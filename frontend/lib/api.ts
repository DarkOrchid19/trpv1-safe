import type { Metrics, PredictionResult } from "./types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  "http://localhost:8000";

const GENERIC_ERROR_MESSAGE = "Unable to analyze this molecule. Please try again.";

export class ApiRequestError extends Error {}

async function parseErrorMessage(response: Response): Promise<string> {
  try {
    const body = await response.json();
    if (typeof body?.detail === "string") return body.detail;
    if (typeof body?.message === "string") return body.message;
  } catch {
    // fall through to generic message
  }
  return GENERIC_ERROR_MESSAGE;
}

export async function predictFromSmiles(smiles: string): Promise<PredictionResult> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ smiles }),
    });
  } catch {
    throw new ApiRequestError("Prediction backend service is currently unreachable. Please ensure the backend is running.");
  }

  if (!response.ok) {
    throw new ApiRequestError(await parseErrorMessage(response));
  }
  return response.json();
}

export async function predictFromCompoundName(compoundName: string): Promise<PredictionResult> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/predict/name`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ compound_name: compoundName }),
    });
  } catch {
    throw new ApiRequestError("Prediction backend service is currently unreachable. Please ensure the backend is running.");
  }

  if (!response.ok) {
    throw new ApiRequestError(await parseErrorMessage(response));
  }
  return response.json();
}

export async function fetchMetrics(): Promise<Metrics> {
  const fallback: Metrics = {
    rocAuc: "0.9993",
    balancedAccuracy: "99.69%",
    mcc: "0.9539",
    scaffoldRocAuc: "0.8524",
    specificity: "100.0%",
    compounds: "3,095",
    cutoff: "Active ≤ 10 µM, Inactive ≥ 50 µM",
    models: ["ExtraTrees", "LightGBM", "XGBoost", "RandomForest", "Super-Ensemble"],
  };
  try {
    const response = await fetch(`${API_BASE_URL}/metrics`, { cache: "no-store" });
    if (!response.ok) return fallback;
    return response.json();
  } catch {
    return fallback;
  }
}
