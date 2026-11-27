"""
backend/predictor.py

Orchestrates prediction flow: SMILES validation, 2D vector depiction,
SOTA Super-Ensemble inference, applicability domain calculation, and SAR feature explanation.
"""
from __future__ import annotations

import logging
from . import config
from .chemistry import InvalidSmilesError, render_structure_svg, validate_smiles
from .model_service import get_active_model
from .pubchem import CompoundNotFoundError, PubChemUnavailableError, resolve_compound_name
from .schemas import PredictionResponse

logger = logging.getLogger("trpv1_safe.predictor")


class PredictionService:
    def __init__(self) -> None:
        self._model = get_active_model()

    def predict_from_smiles(self, smiles: str, compound_name: str | None = None) -> PredictionResponse:
        validated = validate_smiles(smiles)
        structure_svg = render_structure_svg(validated.mol)
        output = self._model.predict(validated.mol)

        descriptors = None
        try:
            descriptors = self._model.explain(validated.mol)
        except Exception as e:
            logger.warning(f"Feature explanation skipped: {e}")
            descriptors = None

        score = output.score
        if score >= 0.70:
            score_label = "High Potency Antagonist"
        elif score >= 0.50:
            score_label = "Moderate Antagonist"
        elif score >= 0.30:
            score_label = "Low Probability"
        else:
            score_label = "Non-Antagonist / Inactive"

        return PredictionResponse(
            smiles=smiles.strip(),
            canonical_smiles=validated.canonical_smiles,
            prediction=output.prediction,
            score=output.score,
            score_label=score_label,
            decision_optimal_cutoff=output.decision_optimal_cutoff,
            optimal_threshold=output.optimal_threshold,
            applicability_domain=output.applicability_domain,
            nearest_tanimoto_similarity=output.nearest_tanimoto_similarity,
            model=output.model_name,
            model_status="Production (Calibrated)",
            structure_svg=structure_svg,
            is_placeholder=False,
            compound_name=compound_name,
            descriptors=descriptors,
        )

    def predict_from_name(self, name: str) -> PredictionResponse:
        smiles = resolve_compound_name(name)
        return self.predict_from_smiles(smiles, compound_name=name.strip())
