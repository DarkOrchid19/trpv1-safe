"""
backend/pubchem.py

Resolves compound names to canonical SMILES via PubChem PUG REST API,
with a built-in fast-lookup dictionary for common TRPV1 ligands and controls.
"""
from __future__ import annotations

import urllib.parse
import urllib.request
import json
import logging

logger = logging.getLogger("trpv1_safe.pubchem")

class CompoundNotFoundError(LookupError):
    """Raised when a compound name cannot be resolved in PubChem."""

class PubChemUnavailableError(IOError):
    """Raised when PubChem PUG REST service is unreachable."""

# Built-in fast dictionary for standard TRPV1 references & controls
COMMON_TRPV1_COMPOUNDS: dict[str, str] = {
    "capsazepine": "O=C1Nc2ccccc2CCN1Cc3ccc(O)c(O)c3",
    "bctc": "CC(C)(C)c1ccc(cc1)NC(=O)Nc2ccc3c(c2)CCN(C3=O)Cc4ccc(c(c4)Cl)Cl",
    "amg 517": "c1cc(c(c(c1)Cl)NC(=O)c2cnc(nc2Cl)Nc3ccc(cc3)OC(F)(F)F)C(F)(F)F",
    "amg517": "c1cc(c(c(c1)Cl)NC(=O)c2cnc(nc2Cl)Nc3ccc(cc3)OC(F)(F)F)C(F)(F)F",
    "sb-366791": "c1ccc(cc1)/C=C/C(=O)Nc2ccc(cc2)c3cnc(nc3Cl)NC4CCCC4",
    "sb366791": "c1ccc(cc1)/C=C/C(=O)Nc2ccc(cc2)c3cnc(nc3Cl)NC4CCCC4",
    "capsaicin": "CC(C)/C=C/CCCC(=O)NCc1ccc(c(c1)OC)O",
    "resiniferatoxin": "CC1=C(C(=O)C2(C1=C(C3C4(C(CC(C2(O3)O4)(C)O)C(=C)C)OC(=O)Cc5ccccc5)O)O)C",
    "vanillin": "COc1cc(ccc1O)C=O",
    "paracetamol": "CC(=O)Nc1ccc(O)cc1",
    "acetaminophen": "CC(=O)Nc1ccc(O)cc1",
    "aspirin": "CC(=O)Oc1ccccc1C(=O)O",
    "ibuprofen": "CC(C)Cc1ccc(cc1)C(C)C(=O)O",
}

def resolve_compound_name(name: str) -> str:
    """Resolve a compound name to canonical SMILES."""
    cleaned = (name or "").strip()
    if not cleaned:
        raise CompoundNotFoundError("Empty compound name.")

    lower_name = cleaned.lower()
    if lower_name in COMMON_TRPV1_COMPOUNDS:
        return COMMON_TRPV1_COMPOUNDS[lower_name]

    # Query PubChem PUG REST
    encoded_name = urllib.parse.quote(cleaned)
    url = f"https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/{encoded_name}/property/CanonicalSMILES/JSON"
    
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "TRPV1-Safe/1.0 (academic; drug-discovery research)"}
    )

    try:
        with urllib.request.urlopen(req, timeout=8) as response:
            if response.status == 200:
                data = json.loads(response.read().decode("utf-8"))
                props = data.get("PropertyTable", {}).get("Properties", [])
                if props and "CanonicalSMILES" in props[0]:
                    return props[0]["CanonicalSMILES"]
                raise CompoundNotFoundError(f"No SMILES found for: {cleaned}")
            else:
                raise CompoundNotFoundError(f"Compound not found: {cleaned}")
    except urllib.error.HTTPError as e:
        if e.code == 404:
            raise CompoundNotFoundError(f"Compound not found in PubChem: {cleaned}")
        logger.warning(f"PubChem HTTP error {e.code} for {cleaned}")
        raise PubChemUnavailableError("PubChem service temporarily unavailable.")
    except Exception as e:
        logger.warning(f"PubChem request failed: {e}")
        raise PubChemUnavailableError("Unable to contact PubChem.")
