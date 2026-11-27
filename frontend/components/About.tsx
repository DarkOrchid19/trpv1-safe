export function About() {
  return (
    <section id="about" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-content px-6 py-20">
        <div className="max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">About the Platform</p>
          <h2 className="font-display text-3xl text-ink">Targeting the TRPV1 Pain Receptor</h2>
          <p className="mt-5 text-base leading-relaxed text-ink-soft">
            The Transient Receptor Potential Vanilloid 1 (TRPV1) channel is a premier clinical target for neuropathic pain, inflammatory hyperalgesia, osteoarthritis, and migraine. Historically, small-molecule antagonists faced severe clinical attrition due to thermal hyperthermia and impaired noxious heat sensation.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            <strong>TRPV1-Safe</strong> provides a state-of-the-art computational screening platform trained on our exhaustively curated dataset of 3,095 experimentally verified small molecules from ChEMBL and PubChem (2,236 active and 859 inactive at the 1 µM IC50 cutoff). Utilizing a 2,747-dimensional fused fingerprint representation and an ensemble of ExtraTrees, LightGBM, XGBoost, and Random Forest, the platform achieves <strong>0.8524 ROC-AUC (0.9272 PR-AUC, 82.62% Accuracy, 0.5597 MCC)</strong> under strict 5-fold Bemis-Murcko scaffold cross-validation and <strong>0.8961 ROC-AUC (0.9520 PR-AUC, 0.6178 MCC)</strong> in 10-fold cross-validation.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-faint">
            TRPV1-Safe is designed for medicinal chemists and computational drug discovery teams to prioritize synthesis candidates and assess applicability domain compliance before running patch-clamp or FLIPR calcium flux assays.
          </p>
        </div>
      </div>
    </section>
  );
}
