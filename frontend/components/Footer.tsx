export function Footer() {
  return (
    <footer className="bg-panel text-white/80">
      <div className="mx-auto max-w-content px-6 py-12">
        <p className="max-w-3xl text-sm leading-relaxed text-white/60">
          For academic research and pre-clinical molecular screening prioritization only. Predictions are in silico computational estimates and must be verified with in vitro functional electrophysiology or fluorescent calcium mobilization assays before in vivo testing.
        </p>
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-semibold text-white/80 tracking-wide">Bitsian Innovators &bull; TRPV1-Safe</span>
          <span>SOTA TRPV1 Antagonist Screening Platform &bull; v1.0.0</span>
        </div>
      </div>
    </footer>
  );
}
