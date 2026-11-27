# TRPV1-Safe: SOTA AI-Powered TRPV1 Antagonist Screening Platform

[![Scaffold ROC-AUC](https://img.shields.io/badge/Scaffold%20ROC--AUC-0.8524-orange.svg)](#benchmark-performance)
[![10-Fold ROC-AUC](https://img.shields.io/badge/10--Fold%20ROC--AUC-0.8961-brightgreen.svg)](#benchmark-performance)
[![Scaffold PR-AUC](https://img.shields.io/badge/Scaffold%20PR--AUC-0.9272-blue.svg)](#benchmark-performance)
[![Scaffold MCC](https://img.shields.io/badge/Scaffold%20MCC-0.5597-purple.svg)](#benchmark-performance)
[![Compounds](https://img.shields.io/badge/Compounds-3%2C095-darkgreen.svg)](#benchmark-performance)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**TRPV1-Safe** is a state-of-the-art computational screening platform for the identification and prioritization of small-molecule antagonists targeting the **Transient Receptor Potential Vanilloid 1 (TRPV1)** ion channel.

Modelled after [hERG-Safe](https://herg-safe.vercel.app), this standalone platform couples a calibrated **2,747-dimensional fused fingerprint Super-Ensemble** (ExtraTrees, LightGBM, XGBoost, and Random Forest) with an interactive Next.js 14 web application, molecular structure visualization, applicability domain verification, and 2D physicochemical SAR explainability.

---

## 🎯 Benchmark Performance

Evaluated on our curated dataset of **3,095 experimentally validated small molecules** from ChEMBL and PubChem (**IC50 ≤ 1 µM cutoff**: 2,236 active | 859 inactive):

| Evaluation Benchmark | ROC-AUC | PR-AUC | Accuracy | Balanced Acc | MCC ($T^*$) | Sensitivity / Specificity |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Bemis-Murcko Scaffold CV** *(Strict 5-Fold Unseen Chemotypes)* | **0.8524** | **0.9272** | **82.62%** | **76.89%** | **0.5597** | 91.77% / 60.65% |
| **10-Fold Random CV** *(Full 3,095 Dataset)* | **0.8961** | **0.9520** | **85.14%** | **79.31%** | **0.6178** | 92.62% / 66.01% |

*Compare: Earlier single-feature baselines on the same 1 µM unseen-family scaffold split yielded 0.811–0.835 ROC-AUC and 0.431–0.505 MCC.*

---

## 🧠 Platform Architecture

```
Molecule Input (SMILES / PubChem Name)
                │
                ▼
      RDKit Validation & 2D SVG
                │
                ▼
  Fused 2,747D Feature Extraction
    ├── 2,048-bit Chiral Morgan ECFP4 (Radius 2)
    ├── 167-bit MACCS Keys
    ├── 512-bit Atom Pair Fingerprints
    └── 20 Continuous RDKit Descriptors (StandardScaled)
                │
                ▼
   Calibrated Base Classifiers
    ├── ExtraTrees (400 trees)
    ├── LightGBM (1,000 estimators)
    ├── XGBoost (1,000 estimators)
    └── Random Forest (400 trees)
                │
                ▼
  Meta-Learner Probability Aggregation
                │
                ├── Applicability Domain (Bulk Tanimoto vs 3,095 set)
                └── 20-Descriptor SAR Comparative Alignment
                │
                ▼
Frontend UI (Interactive Probability Gauge, SVG, SAR Table)
```

---

## 🚀 Quickstart & Local Development

### 1. Backend (FastAPI)

```bash
cd backend
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
uvicorn backend.main:app --reload --port 8000
```

The interactive OpenAPI docs will be available at: `http://localhost:8000/docs`

### 2. Frontend (Next.js 14)

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:3000` to interact with the web interface.

---

## 🌐 Production Deployment

### Backend on Render (Docker)
A ready-to-deploy `render.yaml` and `Dockerfile` are included in the repository root:
1. Connect your GitHub repository to [Render](https://render.com).
2. Create a new **Web Service** using the Docker runtime.
3. Render automatically builds the container and serves the FastAPI application on port 8000.

### Frontend on Vercel
1. Import the repository on [Vercel](https://vercel.com).
2. Set Root Directory to `frontend`.
3. Add Environment Variable:
   - `NEXT_PUBLIC_API_URL`: Your deployed Render backend URL (e.g. `https://trpv1-safe-api.onrender.com`).
4. Click **Deploy**.

---

## 📡 REST API Reference

### `POST /predict`
Input a SMILES string to get real-time classification, probability, applicability domain, and 2D depiction:
```json
{
  "smiles": "O=C1Nc2ccccc2CCN1Cc3ccc(O)c(O)c3"
}
```

### `POST /predict/name`
Resolves common drug names via PubChem PUG REST API:
```json
{
  "compound_name": "Capsazepine"
}
```

### `GET /metrics`
Returns verified out-of-fold benchmark statistics.

---

## 👥 Authors & Acknowledgments

- **Developed by:** Bitsian Innovators
- **Reference Standard:** Modelled after the proven architectural principles of [hERG-Safe](https://herg-safe.vercel.app).
- **Target Receptor:** Human Transient Receptor Potential Vanilloid 1 (UniProt: Q8NER1).
