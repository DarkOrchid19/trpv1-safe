"use client";

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-sm font-medium tracking-wide text-ink-soft"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <span
            aria-hidden
            className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-accent/40 bg-accent-soft"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
              <circle cx="8" cy="8" r="3" fill="#EA580C" />
              <path d="M 8 2 L 8 5" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 8 11 L 8 14" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 2 8 L 5 8" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 11 8 L 14 8" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </span>
          <span className="font-semibold tracking-wider uppercase text-ink">TRPV1-SAFE</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-ink-soft sm:flex">
          <button className="transition hover:text-accent font-medium" onClick={() => scrollToId("predict")}>
            Screen Molecule
          </button>
          <button className="transition hover:text-accent font-medium" onClick={() => scrollToId("model-performance")}>
            Benchmark & Metrics
          </button>
          <button className="transition hover:text-accent font-medium" onClick={() => scrollToId("how-it-works")}>
            Architecture
          </button>
          <button className="transition hover:text-accent font-medium" onClick={() => scrollToId("about")}>
            About
          </button>
        </nav>

        <button
          className="rounded-md border border-line px-4 py-2 text-sm font-medium text-ink transition hover:border-accent hover:text-accent sm:hidden"
          onClick={() => scrollToId("predict")}
        >
          Screen
        </button>
      </div>
    </header>
  );
}
