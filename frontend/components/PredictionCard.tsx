import { GateIcon } from "./GateIcon";
import type { AntagonistPrediction, ApplicabilityDomain } from "@/lib/types";

export function PredictionCard({
  prediction,
  score,
  scoreLabel,
  applicabilityDomain,
  tanimotoSimilarity,
  compoundName,
}: {
  prediction: AntagonistPrediction;
  score: number;
  scoreLabel: string;
  applicabilityDomain: ApplicabilityDomain;
  tanimotoSimilarity: number;
  compoundName?: string | null;
}) {
  const isAntagonist = prediction === "ANTAGONIST";
  const scorePercent = (score * 100).toFixed(1);

  const adBadge =
    applicabilityDomain === "IN_DOMAIN"
      ? { text: "In Domain (High Confidence)", bg: "bg-emerald-50 text-emerald-800 border-emerald-300" }
      : applicabilityDomain === "BORDERLINE"
        ? { text: "Borderline Similarity", bg: "bg-amber-50 text-amber-800 border-amber-300" }
        : { text: "Out of Domain (Novel Chemotype)", bg: "bg-rose-50 text-rose-800 border-rose-300" };

  return (
    <div
      className={`rounded-lg border p-7 sm:p-9 shadow-card ${
        isAntagonist ? "border-accent/40 bg-accent-soft/30" : "border-safe/40 bg-safe-soft/30"
      }`}
    >
      {compoundName && (
        <div className="mb-4 inline-block rounded border border-ink/15 bg-white/80 px-3 py-1 text-xs font-semibold text-ink">
          Compound: {compoundName}
        </div>
      )}

      <div className="flex items-center gap-5">
        <GateIcon state={isAntagonist ? "antagonist" : "non_antagonist"} className="h-16 w-16 flex-shrink-0" />
        <div>
          <p
            className={`text-xs font-bold uppercase tracking-[0.14em] ${
              isAntagonist ? "text-accent-deep" : "text-safe"
            }`}
          >
            Model Prediction
          </p>
          <h2
            className={`mt-1 font-display text-2xl sm:text-3xl font-semibold ${
              isAntagonist ? "text-accent-deep" : "text-safe"
            }`}
          >
            {isAntagonist ? "Potent TRPV1 Antagonist" : "Non-Antagonist / Inactive"}
          </h2>
        </div>
      </div>

      <div className="mt-7 border-t border-ink/10 pt-6">
        <div className="flex items-baseline justify-between">
          <p className="mono-tabular font-mono text-4xl font-bold text-ink sm:text-5xl">{scorePercent}%</p>
          <div className="text-right">
            <span className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${adBadge.bg}`}>
              {adBadge.text}
            </span>
            <p className="mt-1 text-xs text-ink-faint">
              Nearest Tanimoto: {(tanimotoSimilarity * 100).toFixed(1)}%
            </p>
          </div>
        </div>
        <p className="mt-2 text-sm font-medium text-ink-soft">{scoreLabel}</p>
      </div>
    </div>
  );
}
