const STEPS = [
  {
    number: "01",
    title: "Structural Validation",
    body: "SMILES is parsed with RDKit, kekulized, sanitized, and canonicalized into standard 2D representation.",
  },
  {
    number: "02",
    title: "2,747D Fused Featurization",
    body: "Extracts 2,048-bit Chiral Morgan ECFP4, 167-bit MACCS, 512-bit Atom Pairs, and 20 scaled 2D physicochemical descriptors.",
  },
  {
    number: "03",
    title: "Ensemble Consensus & AD Check",
    body: "ExtraTrees, LightGBM, XGBoost, and RF generate calibrated probabilities combined by a meta-learner, guarded by Tanimoto similarity.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-line bg-paper-dim">
      <div className="mx-auto max-w-content px-6 py-20">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">Pipeline Flow</p>
        <h2 className="mb-12 font-display text-3xl text-ink">How TRPV1-Safe Works</h2>

        <div className="grid gap-10 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={step.number} className="relative rounded-lg border border-line bg-white p-6 shadow-card">
              <p className="font-display text-4xl font-bold text-accent/30">{step.number}</p>
              <h3 className="mt-4 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
              {i < STEPS.length - 1 && (
                <div className="mt-8 hidden h-px w-full bg-line-soft sm:block" aria-hidden />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
