"""
backend/schemas.py

Pydantic schemas describing the public API contract for TRPV1-Safe.
"""
from __future__ import annotations

from typing import Literal, Optional
from pydantic import BaseModel, Field


class SmilesRequest(BaseModel):
    smiles: str = Field(..., max_length=500, description="Canonical or raw SMILES representation.")


class CompoundNameRequest(BaseModel):
    compound_name: str = Field(..., max_length=200, description="Common or IUPAC compound name.")


class FeatureDescriptor(BaseModel):
    name: str
    display_name: str
    value: float
    active_median: float
    inactive_median: float
    direction: Literal["aligns_with_active", "aligns_with_inactive", "neutral"]
    interpretation: str


class PredictionResponse(BaseModel):
    smiles: str
    canonical_smiles: str
    prediction: Literal["ANTAGONIST", "NON_ANTAGONIST"]
    score: float
    score_label: str
    decision_optimal_cutoff: Literal["ANTAGONIST", "NON_ANTAGONIST"]
    optimal_threshold: float
    applicability_domain: Literal["IN_DOMAIN", "BORDERLINE", "OUT_OF_DOMAIN"]
    nearest_tanimoto_similarity: float
    model: str
    model_status: str
    structure_svg: str
    is_placeholder: bool = False
    compound_name: Optional[str] = None
    descriptors: Optional[list[FeatureDescriptor]] = None


class CompoundPredictionResponse(PredictionResponse):
    compound_name: str


class MetricsResponse(BaseModel):
    rocAuc: str
    scaffoldRocAuc: str
    scaffoldPrAuc: str
    randomPrAuc: str
    balancedAccuracy: str
    scaffoldAccuracy: str
    mcc: str
    randomMcc: str
    specificity: str
    compounds: str
    cutoff: str
    models: list[str]


class ModelInfoResponse(BaseModel):
    model_name: str
    version: str
    status: str
    optimal_threshold: float
    default_threshold: float
    features: int
