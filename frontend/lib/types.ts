export type AntagonistPrediction = "ANTAGONIST" | "NON_ANTAGONIST";
export type ApplicabilityDomain = "IN_DOMAIN" | "BORDERLINE" | "OUT_OF_DOMAIN";

export interface FeatureDescriptor {
  name: string;
  display_name: string;
  value: number;
  active_median: number;
  inactive_median: number;
  direction: "aligns_with_active" | "aligns_with_inactive" | "neutral";
  interpretation: string;
}

export interface PredictionResult {
  smiles: string;
  canonical_smiles: string;
  prediction: AntagonistPrediction;
  score: number;
  score_label: string;
  decision_optimal_cutoff: AntagonistPrediction;
  optimal_threshold: number;
  applicability_domain: ApplicabilityDomain;
  nearest_tanimoto_similarity: number;
  model: string;
  model_status: string;
  structure_svg: string;
  is_placeholder: boolean;
  compound_name?: string | null;
  descriptors?: FeatureDescriptor[] | null;
}

export interface Metrics {
  rocAuc: string;
  scaffoldRocAuc: string;
  scaffoldPrAuc?: string;
  randomPrAuc?: string;
  balancedAccuracy: string;
  scaffoldAccuracy?: string;
  mcc: string;
  randomMcc?: string;
  specificity: string;
  compounds: string;
  cutoff: string;
  models: string[];
}

export interface ApiError {
  message: string;
}
