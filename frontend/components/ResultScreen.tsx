import type { PredictionResult } from "@/lib/types";
import { MoleculeStructure } from "./MoleculeStructure";
import { PredictionCard } from "./PredictionCard";
import { PredictionDetails } from "./PredictionDetails";
import { WhyThisPrediction } from "./WhyThisPrediction";

export function ResultScreen({
  result,
  onAnalyzeAnother,
}: {
  result: PredictionResult;
  onAnalyzeAnother: () => void;
}) {
  const scorePercent = (result.score * 100).toFixed(1);

  return (
    <main className="min-h-screen bg-paper pb-20">
      <div className="mx-auto max-w-content px-6 py-10 sm:py-14">
        <button
          onClick={onAnalyzeAnother}
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-ink-soft transition hover:text-accent"
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden>
            <path
              d="M10 3 5 8l5 5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Screen another molecule
        </button>

        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <MoleculeStructure structureSvg={result.structure_svg} />
          <PredictionCard
            prediction={result.prediction}
            score={result.score}
            scoreLabel={result.score_label}
            applicabilityDomain={result.applicability_domain}
            tanimotoSimilarity={result.nearest_tanimoto_similarity}
            compoundName={result.compound_name}
          />
        </div>

        <div className="mt-8 space-y-8">
          {result.descriptors && result.descriptors.length > 0 && (
            <WhyThisPrediction descriptors={result.descriptors} />
          )}

          <PredictionDetails
            prediction={result.prediction}
            scorePercent={scorePercent}
            scoreLabel={result.score_label}
            model={result.model}
            decisionOptimal={result.decision_optimal_cutoff}
            optimalThreshold={result.optimal_threshold}
            applicabilityDomain={result.applicability_domain}
            nearestTanimoto={result.nearest_tanimoto_similarity}
            smiles={result.canonical_smiles || result.smiles}
          />
        </div>
      </div>
    </main>
  );
}
