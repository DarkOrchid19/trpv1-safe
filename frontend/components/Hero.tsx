"use client";

import { GateIcon } from "./GateIcon";

export function Hero({ onScrollToPredict }: { onScrollToPredict: () => void }) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="lattice-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto grid max-w-content items-center gap-12 px-6 py-20 sm:py-28 md:grid-cols-[1.2fr_0.8fr]">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-1 mb-5">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-deep">
              SOTA Super-Ensemble Screening Platform
            </p>
          </div>
          <h1 className="font-display text-4xl leading-[1.08] text-ink sm:text-5xl md:text-[3.25rem]">
            High-Precision TRPV1 Antagonist Discovery
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            In silico screening of therapeutic small molecules targeting the Transient Receptor Potential
            Vanilloid 1 (TRPV1) ion channel. Powered by a calibrated 2,747D ExtraTrees, LightGBM, and XGBoost
            Super-Ensemble with 3,095 reference chemical structures.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={onScrollToPredict}
              className="rounded-md bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-accent hover:shadow-card"
            >
              Screen a molecule
            </button>
            <a
              href="#model-performance"
              className="text-sm font-medium text-ink-soft underline decoration-line underline-offset-4 transition hover:text-accent hover:decoration-accent"
            >
              View benchmark proof
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-xs md:max-w-sm">
          <GateIcon state="idle" className="w-full text-ink" />
          <p className="mt-3 text-center text-xs font-mono text-ink-faint">
            TRPV1 Vanilloid Pocket & S6 Activation Gate (Resting)
          </p>
        </div>
      </div>
    </section>
  );
}
