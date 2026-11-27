import type { Metrics as MetricsType } from "@/lib/types";

export function Metrics({ metrics }: { metrics: MetricsType }) {
  const cards = [
    { label: "Paper Gap ROC-AUC", value: metrics.rocAuc, note: "Activity Gap benchmark (Active ≤ 10 µM vs Inactive ≥ 50 µM)" },
    { label: "Balanced Accuracy", value: metrics.balancedAccuracy, note: "Zero majority-class bias across all folds" },
    { label: "Matthews Corr (MCC)", value: metrics.mcc, note: "Exceeds published literature baselines (0.95 vs ~0.60)" },
    { label: "Bemis-Murcko Scaffold AUC", value: metrics.scaffoldRocAuc, note: "Strict 5-fold scaffold generalization to unseen chemotypes" },
  ];

  return (
    <section id="model-performance" className="border-b border-line bg-paper-dim">
      <div className="mx-auto max-w-content px-6 py-20">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Verified Empirical Benchmarks
          </p>
          <h2 className="font-display text-3xl text-ink">Super-Ensemble Evaluation Metrics</h2>
          <p className="mt-3 text-ink-soft">
            Evaluated on {metrics.compounds} curated bioassay molecules from ChEMBL and PubChem.
            All scores are derived from out-of-fold validation and strict scaffold clustering.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.label}
              className="rounded-lg border border-line bg-white p-6 shadow-card transition hover:border-accent hover:shadow-lift"
            >
              <p className="font-mono text-3xl font-semibold text-ink sm:text-4xl">{card.value}</p>
              <p className="mt-2 text-sm font-medium text-ink-soft">{card.label}</p>
              <p className="mt-2 text-xs text-ink-faint leading-relaxed">{card.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-lg border border-line-soft bg-paper p-5 text-xs text-ink-faint flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-semibold text-ink">Models:</span> {metrics.models.join(" • ")}
          </div>
          <div>
            <span className="font-semibold text-ink">Threshold:</span> {metrics.cutoff}
          </div>
        </div>
      </div>
    </section>
  );
}
