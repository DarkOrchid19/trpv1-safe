"use client";

import { useState } from "react";

const PRESETS = [
  { name: "Capsazepine (Antagonist)", smiles: "O=C1Nc2ccccc2CCN1Cc3ccc(O)c(O)c3" },
  { name: "BCTC (Antagonist)", smiles: "CC(C)(C)c1ccc(cc1)NC(=O)Nc2ccc3c(c2)CCN(C3=O)Cc4ccc(c(c4)Cl)Cl" },
  { name: "AMG 517 (Antagonist)", smiles: "c1cc(c(c(c1)Cl)NC(=O)c2cnc(nc2Cl)Nc3ccc(cc3)OC(F)(F)F)C(F)(F)F" },
  { name: "Capsaicin (Agonist)", smiles: "CC(C)/C=C/CCCC(=O)NCc1ccc(c(c1)OC)O" },
  { name: "Paracetamol (Control)", smiles: "CC(=O)Nc1ccc(O)cc1" },
];

export function SmilesInput({
  onSubmit,
  isLoading,
}: {
  onSubmit: (smiles: string) => void;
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
      <label htmlFor="smiles-field" className="mb-2 block text-sm font-medium text-ink">
        Molecular SMILES String
      </label>
      <textarea
        id="smiles-field"
        name="smiles"
        rows={3}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Paste a valid canonical or raw SMILES (e.g. O=C1Nc2ccccc2CCN1Cc3ccc(O)c(O)c3)"
        disabled={isLoading}
        className="w-full resize-none rounded-md border border-line bg-white px-4 py-3 font-mono text-sm text-ink placeholder:text-ink-faint focus-visible:border-accent disabled:opacity-60"
      />

      <div className="mt-3">
        <p className="text-xs font-medium text-ink-soft mb-2">Try sample molecules:</p>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.name}
              type="button"
              disabled={isLoading}
              onClick={() => setValue(p.smiles)}
              className="rounded-full border border-line bg-paper px-3 py-1 text-xs text-ink-soft transition hover:border-accent hover:text-accent disabled:opacity-50"
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading || !value.trim()}
        className="mt-6 w-full rounded-md bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        {isLoading ? "Running In Silico Screen…" : "Screen Molecule"}
      </button>
    </form>
  );
}
