export function ErrorBanner({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-md border border-risk/30 bg-risk-soft px-4 py-3 text-sm text-risk"
    >
      <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 flex-shrink-0" fill="none" aria-hidden>
        <circle cx="10" cy="10" r="8" stroke="#DC2626" strokeWidth="1.5" />
        <line x1="10" y1="6" x2="10" y2="11" stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="10" cy="14" r="1" fill="#DC2626" />
      </svg>
      <span className="font-medium">{message}</span>
    </div>
  );
}
