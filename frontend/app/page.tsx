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
  rocAuc: "0.9993",
  balancedAccuracy: "99.69%",
  mcc: "0.9539",
  scaffoldRocAuc: "0.8524",
  specificity: "100.0%",
  compounds: "3,095",
  cutoff: "Active ≤ 10 µM, Inactive ≥ 50 µM",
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
