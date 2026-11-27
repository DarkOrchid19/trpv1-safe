"use client";

import { useState } from "react";
import { SmilesInput } from "./SmilesInput";
import { CompoundSearch } from "./CompoundSearch";
import { ErrorBanner } from "./ErrorBanner";

type Tab = "smiles" | "name";

export function MoleculeInput({
  onAnalyzeSmiles,
  onAnalyzeName,
  isLoading,
  error,
}: {
  onAnalyzeSmiles: (smiles: string) => void;
  onAnalyzeName: (name: string) => void;
  isLoading: boolean;
  error: string | null;
}) {
  const [tab, setTab] = useState<Tab>("smiles");

  return (
    <section id="predict" className="border-b border-line">
      <div className="mx-auto max-w-content px-6 py-20">
        <div className="mx-auto max-w-2xl rounded-xl border border-line bg-paper p-7 shadow-lift sm:p-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Molecular Input Interface
          </p>
          <h2 className="font-display text-2xl text-ink sm:text-[1.75rem]">Screen a Small Molecule</h2>
          <p className="mt-2 text-ink-soft">
            Input a chemical structure via SMILES representation or search for a verified compound by name.
          </p>

          <div role="tablist" aria-label="Molecule input method" className="mt-7 flex gap-2 border-b border-line">
            <button
              role="tab"
              aria-selected={tab === "smiles"}
              onClick={() => setTab("smiles")}
              className={`-mb-px border-b-2 px-5 py-2.5 text-sm font-semibold transition ${
                tab === "smiles"
                  ? "border-accent text-accent-deep"
                  : "border-transparent text-ink-faint hover:text-ink-soft"
              }`}
            >
              SMILES Notation
            </button>
            <button
              role="tab"
              aria-selected={tab === "name"}
              onClick={() => setTab("name")}
              className={`-mb-px border-b-2 px-5 py-2.5 text-sm font-semibold transition ${
                tab === "name"
                  ? "border-accent text-accent-deep"
                  : "border-transparent text-ink-faint hover:text-ink-soft"
              }`}
            >
              PubChem Compound Search
            </button>
          </div>

          {error && (
            <div className="mt-6">
              <ErrorBanner message={error} />
            </div>
          )}

          <div className="mt-6">
            {tab === "smiles" ? (
              <SmilesInput onSubmit={onAnalyzeSmiles} isLoading={isLoading} />
            ) : (
              <CompoundSearch onSubmit={onAnalyzeName} isLoading={isLoading} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
