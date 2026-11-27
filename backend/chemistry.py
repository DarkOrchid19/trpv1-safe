"""
backend/chemistry.py

Chemistry utilities for TRPV1-Safe.
Handles SMILES validation, sanitization, and 2D vector depiction.
"""
from __future__ import annotations

from dataclasses import dataclass
from rdkit import Chem
from rdkit.Chem import AllChem
from rdkit.Chem.Draw import rdMolDraw2D


class InvalidSmilesError(ValueError):
    """Raised when a SMILES string cannot be parsed into a valid molecule."""


@dataclass
class ValidatedMolecule:
    mol: Chem.Mol
    canonical_smiles: str


def validate_smiles(smiles: str) -> ValidatedMolecule:
    """Parse and sanitize a SMILES string with RDKit."""
    smiles = (smiles or "").strip()
    if not smiles:
        raise InvalidSmilesError("Empty SMILES string.")

    mol = Chem.MolFromSmiles(smiles, sanitize=True)
    if mol is None:
        raise InvalidSmilesError(f"Could not parse SMILES: {smiles!r}")

    if mol.GetNumAtoms() == 0:
        raise InvalidSmilesError("Molecule has no atoms.")

    canonical = Chem.MolToSmiles(mol, canonical=True)
    return ValidatedMolecule(mol=mol, canonical_smiles=canonical)


def render_structure_svg(mol: Chem.Mol, width: int = 480, height: int = 360) -> str:
    """Render a 2D depiction of mol as a clean SVG string."""
    mol_for_drawing = Chem.Mol(mol)
    AllChem.Compute2DCoords(mol_for_drawing)

    drawer = rdMolDraw2D.MolDraw2DSVG(width, height)
    options = drawer.drawOptions()
    options.clearBackground = False
    options.bondLineWidth = 2
    options.padding = 0.12

    rdMolDraw2D.PrepareAndDrawMolecule(drawer, mol_for_drawing)
    drawer.FinishDrawing()
    return drawer.GetDrawingText()
