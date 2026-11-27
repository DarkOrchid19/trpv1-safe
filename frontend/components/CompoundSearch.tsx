"use client";

import { useState } from "react";

const POPULAR_COMPOUNDS = ["Capsazepine", "BCTC", "AMG 517", "Capsaicin", "Resiniferatoxin", "Paracetamol"];

export function CompoundSearch({
  onSubmit,
  isLoading,
}: {
  onSubmit: (name: string) => void;
  isLoading: boolean;
}) {
  const [value, setValue] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(value);
      }}
    >
      <label htmlFor="compound-field" className="mb-2 block text-sm font-medium text-ink">
        Common or IUPAC Compound Name
      </label>
      <input
        id="compound-field"
        name="compound_name"
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="e.g. Capsazepine, BCTC, AMG 517, Capsaicin"
        disabled={isLoading}
        className="w-full rounded-md border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus-visible:border-accent disabled:opacity-60"
      />

      <div className="mt-3">
        <p className="text-xs font-medium text-ink-soft mb-2">Common references:</p>
        <div className="flex flex-wrap gap-2">
          {POPULAR_COMPOUNDS.map((name) => (
            <button
              key={name}
              type="button"
              disabled={isLoading}
              onClick={() => setValue(name)}
              className="rounded-full border border-line bg-paper px-3 py-1 text-xs text-ink-soft transition hover:border-accent hover:text-accent disabled:opacity-50"
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading || !value.trim()}
        className="mt-6 w-full rounded-md bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        {isLoading ? "Resolving PubChem & Screening…" : "Find & Screen"}
      </button>
    </form>
  );
}
