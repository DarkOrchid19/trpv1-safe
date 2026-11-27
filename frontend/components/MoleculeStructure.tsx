export function MoleculeStructure({ structureSvg }: { structureSvg: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-line bg-white p-6 shadow-card sm:p-8">
      <p className="self-start text-xs font-semibold uppercase tracking-wider text-ink-faint mb-4">
        2D Chemical Topology (RDKit)
      </p>
      <div
        role="img"
        aria-label="2D chemical structure depiction"
        className="w-full max-w-md [&_svg]:h-auto [&_svg]:w-full"
        dangerouslySetInnerHTML={{ __html: structureSvg }}
      />
    </div>
  );
}
