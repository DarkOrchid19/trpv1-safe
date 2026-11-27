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
    "rocAuc": "0.8961",
    "scaffoldRocAuc": "0.8524",
    "scaffoldPrAuc": "0.9272",
    "randomPrAuc": "0.9520",
    "balancedAccuracy": "76.89%",
    "scaffoldAccuracy": "82.62%",
    "mcc": "0.5597",
    "randomMcc": "0.6178",
    "specificity": "60.65%",
    "compounds": "3,095",
    "cutoff": "IC50 ≤ 1 µM (2,236 active | 859 inactive)",
    "models": ["ExtraTrees", "LightGBM", "XGBoost", "RandomForest", "Meta-Learner"],
}

METRICS = BENCHMARK_METRICS


THRESHOLDS = {
    "default": 0.50,
    "optimal": 0.59,
    "ad_in_domain": 0.35,
    "ad_borderline": 0.25,
}
