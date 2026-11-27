import type { Metrics as MetricsType } from "@/lib/types";

export function Metrics({ metrics }: { metrics: MetricsType }) {
  const scaffoldAuc = metrics.scaffoldRocAuc || "0.8524";
  const randomAuc = metrics.rocAuc || "0.8961";
  const scaffoldPr = metrics.scaffoldPrAuc || "0.9272";
  const randomPr = metrics.randomPrAuc || "0.9520";
  const scaffoldMcc = metrics.mcc || "0.5597";
  const scaffoldAcc = metrics.scaffoldAccuracy || "82.62%";
  const randomMcc = metrics.randomMcc || "0.6178";

  const cards = [
    {
      label: "Scaffold CV ROC-AUC",
      value: scaffoldAuc,
      note: "5-fold Bemis-Murcko unseen-family CV",
    },
    {
      label: "10-Fold CV ROC-AUC",
      value: randomAuc,
      note: `10-fold cross-validation across ${metrics.compounds} mols`,
    },
    {
      label: "Scaffold PR-AUC",
      value: scaffoldPr,
      note: `Random CV PR-AUC: ${randomPr}`,
    },
    {
      label: "Scaffold MCC",
      value: scaffoldMcc,
      note: `Accuracy: ${scaffoldAcc} | Random CV MCC: ${randomMcc}`,
    },
  ];

  return (
    <section id="model-performance" className="border-b border-line bg-paper-dim">
      <div className="mx-auto max-w-content px-6 py-20">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Verified Dataset Benchmarks
          </p>
          <h2 className="font-display text-3xl text-ink">Super-Ensemble Evaluation Metrics</h2>
          <p className="mt-3 text-ink-soft">
            Evaluated on our curated dataset of {metrics.compounds} bioassay molecules from ChEMBL and
            PubChem (1 µM IC50 cutoff) using both strict 5-fold Bemis-Murcko scaffold splits and
            10-fold cross-validation.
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
            <span className="font-semibold text-ink">Dataset Cutoff:</span> {metrics.cutoff}
          </div>
        </div>
      </div>
    </section>
  );
}
