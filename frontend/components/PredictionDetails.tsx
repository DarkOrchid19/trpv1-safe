"use client";

import { useState } from "react";
import type { AntagonistPrediction, ApplicabilityDomain } from "@/lib/types";

function Row({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
      <span className="text-sm font-medium text-ink-soft">{label}</span>
      <span className={`break-all text-right text-sm text-ink sm:text-left ${mono ? "font-mono" : ""}`}>
        {value}
      </span>
    </div>
  );
}

export function PredictionDetails({
  prediction,
  scorePercent,
  scoreLabel,
  model,
  decisionOptimal,
  optimalThreshold,
  applicabilityDomain,
  nearestTanimoto,
  smiles,
}: {
  prediction: AntagonistPrediction;
  scorePercent: string;
  scoreLabel: string;
  model: string;
  decisionOptimal: AntagonistPrediction;
  optimalThreshold: number;
  applicabilityDomain: ApplicabilityDomain;
  nearestTanimoto: number;
  smiles: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(smiles);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard access denied
    }
  };

  return (
    <div className="rounded-lg border border-line bg-white p-7 sm:p-9 shadow-card">
      <h3 className="font-display text-xl font-semibold text-ink">Inference Specification & Parameters</h3>

      <div className="mt-4 divide-y divide-line-soft">
        <Row label="Binary Classification (0.50 Threshold)" value={prediction} />
        <Row label="Youden-J Optimal Cutoff Decision" value={`${decisionOptimal} (threshold ≥ ${optimalThreshold})`} />
        <Row label="Calibrated Ensemble Probability" value={`${scorePercent}% (${scoreLabel})`} mono />
        <Row label="Applicability Domain (Tanimoto ECFP4)" value={`${applicabilityDomain} (max sim: ${(nearestTanimoto * 100).toFixed(1)}%)`} />
        <Row label="Architecture Ensemble" value={model} />

        <div className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <span className="text-sm font-medium text-ink-soft">Canonical SMILES</span>
          <div className="flex w-full flex-col items-end gap-2 sm:w-auto">
            <span className="break-all text-right font-mono text-xs text-ink bg-paper p-2 rounded border border-line">
              {smiles}
            </span>
            <button
              onClick={handleCopy}
              className="rounded border border-line px-3 py-1 text-xs font-semibold text-ink-soft transition hover:border-accent hover:text-accent"
            >
              {copied ? "Copied to clipboard!" : "Copy SMILES"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
