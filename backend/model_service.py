from typing import Protocol, runtime_checkable
from backend.schemas import ModelInfoResponse
from backend.models.super_ensemble_model import SuperEnsembleModel, SuperEnsembleOutput
from rdkit import Chem


@runtime_checkable
class ModelAdapter(Protocol):
    def predict(self, mol: Chem.Mol) -> SuperEnsembleOutput:
        ...

    def get_info(self) -> dict:
        ...

    def explain(self, mol: Chem.Mol) -> list:
        ...


_active_model: SuperEnsembleModel | None = None


def get_active_model() -> SuperEnsembleModel:
    global _active_model
    if _active_model is None:
        _active_model = SuperEnsembleModel()
    return _active_model
