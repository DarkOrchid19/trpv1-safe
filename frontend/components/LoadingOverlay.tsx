import { GateIcon } from "./GateIcon";

export function LoadingOverlay() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm"
    >
      <div className="mx-6 flex max-w-sm flex-col items-center rounded-xl border border-line bg-paper px-10 py-10 text-center shadow-lift">
        <GateIcon state="analyzing" className="h-20 w-20" />
        <p className="mt-5 font-display text-xl text-ink">Evaluating TRPV1 Activity...</p>
        <p className="mt-2 text-sm text-ink-soft">
          Generating 2,747D fingerprint descriptors and querying the calibrated Super-Ensemble.
        </p>
      </div>
    </div>
  );
}
