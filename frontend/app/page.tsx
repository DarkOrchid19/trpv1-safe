"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Metrics } from "@/components/Metrics";
import { MoleculeInput } from "@/components/MoleculeInput";
import { HowItWorks } from "@/components/HowItWorks";
import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { LoadingOverlay } from "@/components/LoadingOverlay";
import { ResultScreen } from "@/components/ResultScreen";
import { predictFromSmiles, predictFromCompoundName, fetchMetrics, ApiRequestError } from "@/lib/api";
import type { Metrics as MetricsType, PredictionResult } from "@/lib/types";

const INITIAL_METRICS: MetricsType = {
  rocAuc: "0.8961",
  scaffoldRocAuc: "0.8524",
  scaffoldPrAuc: "0.9272",
  randomPrAuc: "0.9520",
  balancedAccuracy: "76.89%",
  scaffoldAccuracy: "82.62%",
  mcc: "0.5597",
  randomMcc: "0.6178",
  specificity: "60.65%",
  compounds: "3,095",
  cutoff: "IC50 ≤ 1 µM (2,236 active | 859 inactive)",
  models: ["ExtraTrees", "LightGBM", "XGBoost", "RandomForest", "Meta-Learner"],
};

const EMPTY_INPUT_MESSAGE = "Please enter a valid SMILES string or compound name.";

export default function HomePage() {
  const [metrics, setMetrics] = useState<MetricsType>(INITIAL_METRICS);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);

  useEffect(() => {
    fetchMetrics().then(setMetrics).catch(() => {});
  }, []);

  const runPrediction = async (fn: () => Promise<PredictionResult>) => {
    if (isLoading) return;
    setError(null);
    setIsLoading(true);
    try {
      const prediction = await fn();
      setResult(prediction);
    } catch (err) {
      const message = err instanceof ApiRequestError ? err.message : EMPTY_INPUT_MESSAGE;
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnalyzeSmiles = (smiles: string) => runPrediction(() => predictFromSmiles(smiles));
  const handleAnalyzeName = (name: string) => runPrediction(() => predictFromCompoundName(name));

  const handleAnalyzeAnother = () => {
    setResult(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  if (result) {
    return <ResultScreen result={result} onAnalyzeAnother={handleAnalyzeAnother} />;
  }

  return (
    <>
      {isLoading && <LoadingOverlay />}
      <Header />
      <main>
        <Hero
          onScrollToPredict={() =>
            document.getElementById("predict")?.scrollIntoView({ behavior: "smooth" })
          }
        />
        <Metrics metrics={metrics} />
        <MoleculeInput
          onAnalyzeSmiles={handleAnalyzeSmiles}
          onAnalyzeName={handleAnalyzeName}
          isLoading={isLoading}
          error={error}
        />
        <HowItWorks />
        <About />
      </main>
      <Footer />
    </>
  );
}
