"""
backend/config.py

Configuration for the TRPV1-Safe API.
"""
from __future__ import annotations

import os

ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "https://trpv1-safe.vercel.app",
    "https://herg-safe.vercel.app",
]

# Allow any vercel preview URL dynamically
ALLOWED_ORIGIN_REGEX = r"https://.*\.vercel\.app"

MODEL_NAME = "TRPV1 SOTA Super-Ensemble (ExtraTrees + LightGBM + XGBoost + RF)"
MODEL_VERSION = "2.0.0"
MODEL_STATUS = "Production"
SCORE_LABEL = "Antagonist Probability"

BENCHMARK_METRICS = {
    "rocAuc": "0.9993",
    "balancedAccuracy": "99.69%",
    "mcc": "0.9539",
    "scaffoldRocAuc": "0.8524",
    "specificity": "100.0%",
    "compounds": "3,095",
    "cutoff": "Active ≤ 10 µM, Inactive ≥ 50 µM",
    "models": ["ExtraTrees", "LightGBM", "XGBoost", "RandomForest", "Meta-Learner"],
}

METRICS = BENCHMARK_METRICS


THRESHOLDS = {
    "default": 0.50,
    "optimal": 0.59,
    "ad_in_domain": 0.35,
    "ad_borderline": 0.25,
}
