"""
backend/main.py

TRPV1-Safe Web API.
FastAPI endpoints for SOTA TRPV1 Antagonist Screening.
"""
from __future__ import annotations

import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from . import config
from .chemistry import InvalidSmilesError
from .predictor import PredictionService
from .pubchem import CompoundNotFoundError, PubChemUnavailableError
from .schemas import (
    CompoundNameRequest,
    CompoundPredictionResponse,
    MetricsResponse,
    ModelInfoResponse,
    PredictionResponse,
    SmilesRequest,
)

logger = logging.getLogger("trpv1_safe")

prediction_service: PredictionService | None = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    global prediction_service
    logger.info("Initializing SOTA TRPV1 Super-Ensemble service...")
    prediction_service = PredictionService()
    logger.info("TRPV1 Super-Ensemble service online.")
    yield


app = FastAPI(
    title="TRPV1-Safe API",
    description="SOTA in silico screening platform for Transient Receptor Potential Vanilloid 1 (TRPV1) antagonists.",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=config.ALLOWED_ORIGINS,
    allow_origin_regex=config.ALLOWED_ORIGIN_REGEX,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "trpv1-safe-api",
        "model": config.MODEL_NAME,
        "version": config.MODEL_VERSION,
        "model_loaded": prediction_service is not None,
    }


@app.get("/metrics", response_model=MetricsResponse)
def get_metrics():
    return config.BENCHMARK_METRICS


@app.get("/model/info", response_model=ModelInfoResponse)
def get_model_info():
    if not prediction_service:
        raise HTTPException(status_code=503, detail="Prediction service not initialized")
    return prediction_service._model.get_info()


@app.post("/predict", response_model=PredictionResponse)
def predict(request: SmilesRequest):
    if not prediction_service:
        raise HTTPException(status_code=503, detail="Prediction service not initialized")

    smiles = (request.smiles or "").strip()
    if not smiles:
        raise HTTPException(status_code=400, detail="Please enter a SMILES string or compound name.")

    try:
        return prediction_service.predict_from_smiles(smiles)
    except InvalidSmilesError as e:
        raise HTTPException(status_code=422, detail=f"Invalid SMILES: {str(e)}")
    except Exception as e:
        logger.error(f"Prediction error: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail="An error occurred while evaluating the molecule.")


@app.post("/predict/name", response_model=CompoundPredictionResponse)
def predict_name(request: CompoundNameRequest):
    if not prediction_service:
        raise HTTPException(status_code=503, detail="Prediction service not initialized")

    name = (request.compound_name or "").strip()
    if not name:
        raise HTTPException(status_code=400, detail="Please enter a compound name.")

    try:
        return prediction_service.predict_from_name(name)
    except CompoundNotFoundError:
        raise HTTPException(
            status_code=404,
            detail=f"Compound '{name}' could not be resolved in PubChem. Please provide SMILES directly.",
        )
    except PubChemUnavailableError:
        raise HTTPException(
            status_code=503,
            detail="PubChem service is temporarily unreachable. Please enter SMILES directly.",
        )
    except InvalidSmilesError as e:
        raise HTTPException(status_code=422, detail=f"Resolved SMILES was invalid: {str(e)}")
    except Exception as e:
        logger.error(f"Prediction error for '{name}': {e}", exc_info=True)
        raise HTTPException(status_code=500, detail="An error occurred while evaluating the compound.")
