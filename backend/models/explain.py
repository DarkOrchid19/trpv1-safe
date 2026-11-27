"""
backend/models/explain.py

Computes RDKit 2D physicochemical descriptors for a molecule and compares them
against verified empirical benchmarks from the 3,095 TRPV1 compound dataset.
"""
from __future__ import annotations

from rdkit import Chem
from rdkit.Chem import Descriptors
from ..schemas import FeatureDescriptor

# Benchmark medians computed from our 3,095-compound ChEMBL/PubChem training set
REFERENCE_MEDIANS = {
    "MolWt": {
        "display": "Molecular Weight (Da)",
        "active": 431.42,
        "inactive": 385.52,
        "interp_high": "Higher MW matches extended hydrophobic pocket requirement",
        "interp_low": "Lower MW typical of smaller inactive fragments",
    },
    "MolLogP": {
        "display": "Lipophilicity (cLogP)",
        "active": 4.76,
        "inactive": 4.31,
        "interp_high": "Optimal lipophilicity to partition into S3/S4 transmembrane cleft",
        "interp_low": "Lower lipophilicity reduces vanilloid pocket penetration",
    },
    "BertzCT": {
        "display": "Molecular Complexity (BertzCT)",
        "active": 1048.14,
        "inactive": 933.65,
        "interp_high": "Higher complexity correlates with multi-subpocket interaction",
        "interp_low": "Lower structural complexity characteristic of inactives",
    },
    "NumHDonors": {
        "display": "H-Bond Donors (HBD)",
        "active": 2.00,
        "inactive": 1.00,
        "interp_high": "Presence of donor motifs enables key H-bonds with Thr550 / Arg557",
        "interp_low": "Deficit in donors weakens critical channel anchor interactions",
    },
    "NumHAcceptors": {
        "display": "H-Bond Acceptors (HBA)",
        "active": 4.00,
        "inactive": 4.00,
        "interp_high": "Matches optimal 4-acceptor vanilloid pharmacophore window",
        "interp_low": "Acceptor count matches standard range",
    },
    "TPSA": {
        "display": "Polar Surface Area (TPSA Å²)",
        "active": 70.67,
        "inactive": 66.83,
        "interp_high": "Within optimal 60-80 Å² range for vanilloid channel blockade",
        "interp_low": "Low polar surface area may impair target orientation",
    },
    "NumRotatableBonds": {
        "display": "Rotatable Bonds (Flexibility)",
        "active": 4.00,
        "inactive": 4.00,
        "interp_high": "Higher flexibility imposes entropic binding penalty",
        "interp_low": "Conformational rigidity pre-organizes bioactive pose",
    },
    "RingCount": {
        "display": "Ring System Count",
        "active": 4.00,
        "inactive": 3.00,
        "interp_high": "Multiple ring scaffolds fill peripheral channel subcavities",
        "interp_low": "Fewer ring systems typical of inactive compounds",
    },
    "NumAromaticRings": {
        "display": "Aromatic Rings",
        "active": 3.00,
        "inactive": 3.00,
        "interp_high": "Aromatic π-π stacking with Tyr511 and Phe543",
        "interp_low": "Aromatic ring count within typical range",
    },
    "HeavyAtomCount": {
        "display": "Heavy Atom Count",
        "active": 30.00,
        "inactive": 27.00,
        "interp_high": "High van der Waals contact area within the pore",
        "interp_low": "Shorter atom footprint reduces binding surface",
    },
}

def compute_descriptor_explanations(mol: Chem.Mol) -> list[FeatureDescriptor]:
    """Calculate descriptors and comparative alignment with active vs inactive reference."""
    results = []

    for name, ref in REFERENCE_MEDIANS.items():
        func = getattr(Descriptors, name, None)
        if func is None:
            continue
        try:
            val = float(func(mol))
        except Exception:
            val = 0.0

        act_med = ref["active"]
        inact_med = ref["inactive"]

        # Direction assessment
        if act_med != inact_med:
            dist_act = abs(val - act_med)
            dist_inact = abs(val - inact_med)
            if dist_act < dist_inact:
                direction = "aligns_with_active"
                interp = ref["interp_high"] if val >= act_med else ref["interp_low"]
            else:
                direction = "aligns_with_inactive"
                interp = ref["interp_low"] if val <= inact_med else ref["interp_high"]
        else:
            direction = "neutral"
            interp = f"Matches standard reference level ({val:.1f})"

        results.append(
            FeatureDescriptor(
                name=name,
                display_name=ref["display"],
                value=round(val, 2),
                active_median=act_med,
                inactive_median=inact_med,
                direction=direction,
                interpretation=interp,
            )
        )

    return results
