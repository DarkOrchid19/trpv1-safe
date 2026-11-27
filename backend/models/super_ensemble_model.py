"""
backend/models/super_ensemble_model.py

Production adapter loading and executing the SOTA TRPV1 Super-Ensemble.
"""
from __future__ import annotations

import os
import sys
from pathlib import Path
from dataclasses import dataclass
from typing import Literal

import numpy as np
import joblib

from rdkit import Chem
from rdkit.Chem import rdFingerprintGenerator, MACCSkeys, Descriptors, DataStructs

from .model_defs import SuperEnsembleClassifier
from .explain import compute_descriptor_explanations
from .. import config

ARTIFACTS_DIR = Path(__file__).resolve().parent.parent / "artifacts"
BUNDLE_PATH = ARTIFACTS_DIR / "trpv1_super_ensemble.joblib"

@dataclass(frozen=True)
class SuperEnsembleOutput:
    prediction: Literal["ANTAGONIST", "NON_ANTAGONIST"]
    score: float
    decision_optimal_cutoff: Literal["ANTAGONIST", "NON_ANTAGONIST"]
    optimal_threshold: float
    applicability_domain: Literal["IN_DOMAIN", "BORDERLINE", "OUT_OF_DOMAIN"]
    nearest_tanimoto_similarity: float
    model_name: str
    is_placeholder: bool = False


class SuperEnsembleModel:
    """Production SOTA TRPV1 Super-Ensemble model adapter."""

    def __init__(self):
        if not BUNDLE_PATH.exists():
            raise FileNotFoundError(f"Model bundle not found at {BUNDLE_PATH}")

        # Ensure model_defs is importable by joblib
        backend_dir = str(Path(__file__).resolve().parent.parent)
        models_dir = str(Path(__file__).resolve().parent)
        if backend_dir not in sys.path:
            sys.path.insert(0, backend_dir)
        if models_dir not in sys.path:
            sys.path.insert(0, models_dir)

        self.bundle = joblib.load(BUNDLE_PATH)
        self.model: SuperEnsembleClassifier = self.bundle["model"]
        self.featurizer_info = self.bundle["featurizer"]
        self.desc_names = self.featurizer_info["desc_names"]
        self.scaler = self.featurizer_info["scaler"]
        self.optimal_threshold = float(self.bundle.get("optimal_threshold", 0.59))
        self.reference_fps = self.bundle.get("reference_ecfp", [])

        # Generator instances
        self.mfp_gen = rdFingerprintGenerator.GetMorganGenerator(
            radius=2, fpSize=2048, includeChirality=True
        )
        self.ap_gen = rdFingerprintGenerator.GetAtomPairGenerator(
            fpSize=512, includeChirality=True
        )

    def featurize(self, mol: Chem.Mol) -> tuple[np.ndarray, DataStructs.ExplicitBitVect]:
        """Convert an RDKit Mol into the 2,747D fused representation."""
        # 1. Chiral ECFP4 (2048)
        ecfp = self.mfp_gen.GetFingerprint(mol)
        ecfp_arr = np.zeros(2048, dtype=np.float32)
        DataStructs.ConvertToNumpyArray(ecfp, ecfp_arr)

        # 2. MACCS (167)
        maccs = MACCSkeys.GenMACCSKeys(mol)
        maccs_arr = np.zeros(167, dtype=np.float32)
        DataStructs.ConvertToNumpyArray(maccs, maccs_arr)

        # 3. Atom Pair (512)
        ap = self.ap_gen.GetFingerprint(mol)
        ap_arr = np.zeros(512, dtype=np.float32)
        DataStructs.ConvertToNumpyArray(ap, ap_arr)

        fp_vector = np.concatenate([ecfp_arr, maccs_arr, ap_arr])

        # 4. 20 Physicochemical Descriptors
        desc = []
        for name in self.desc_names:
            func = getattr(Descriptors, name, None)
            try:
                val = float(func(mol))
                if np.isnan(val) or np.isinf(val):
                    val = 0.0
            except Exception:
                val = 0.0
            desc.append(val)

        desc_arr = np.array([desc], dtype=np.float32)
        desc_scaled = self.scaler.transform(desc_arr)[0]

        X = np.concatenate([fp_vector, desc_scaled]).reshape(1, -1)
        return X, ecfp

    def predict(self, mol: Chem.Mol) -> SuperEnsembleOutput:
        """Score an RDKit molecule and compute applicability domain."""
        X, ecfp = self.featurize(mol)

        # Calibrated probability
        proba = float(self.model.predict_proba(X)[0, 1])

        # Standard threshold
        pred_label = "ANTAGONIST" if proba >= config.THRESHOLDS["default"] else "NON_ANTAGONIST"
        # Optimal threshold
        pred_opt = "ANTAGONIST" if proba >= self.optimal_threshold else "NON_ANTAGONIST"

        # Applicability Domain (Bulk Tanimoto against 3,095 reference set)
        if self.reference_fps:
            sims = DataStructs.BulkTanimotoSimilarity(ecfp, self.reference_fps)
            max_sim = float(max(sims)) if sims else 0.0
        else:
            max_sim = 1.0

        if max_sim >= config.THRESHOLDS["ad_in_domain"]:
            ad_status = "IN_DOMAIN"
        elif max_sim >= config.THRESHOLDS["ad_borderline"]:
            ad_status = "BORDERLINE"
        else:
            ad_status = "OUT_OF_DOMAIN"

        return SuperEnsembleOutput(
            prediction=pred_label,
            score=round(proba, 4),
            decision_optimal_cutoff=pred_opt,
            optimal_threshold=round(self.optimal_threshold, 2),
            applicability_domain=ad_status,
            nearest_tanimoto_similarity=round(max_sim, 4),
            model_name=config.MODEL_NAME,
            is_placeholder=False,
        )

    def explain(self, mol: Chem.Mol):
        """Return the physical descriptor breakdown."""
        return compute_descriptor_explanations(mol)

    def get_info(self):
        return {
            "model_name": config.MODEL_NAME,
            "version": config.MODEL_VERSION,
            "status": "production_ready",
            "optimal_threshold": round(self.optimal_threshold, 2),
            "default_threshold": config.THRESHOLDS["default"],
            "features": 2747,
        }

