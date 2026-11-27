import type { FeatureDescriptor } from "@/lib/types";

export function WhyThisPrediction({ descriptors }: { descriptors: FeatureDescriptor[] }) {
  if (!descriptors || descriptors.length === 0) {
    return null;
  }

  return (
    <div className="rounded-lg border border-line bg-white p-7 sm:p-9 shadow-card">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Structure-Activity Relationship (SAR) Breakdown
        </p>
        <h3 className="font-display text-xl font-semibold text-ink mt-1">
          Physicochemical Descriptor Alignment
        </h3>
        <p className="mt-2 text-sm text-ink-soft">
          How this molecule’s key properties compare against the empirical medians of verified active antagonists vs inactives in our 3,095-compound library.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-line text-xs font-semibold uppercase text-ink-faint">
              <th className="py-3 px-3">Descriptor</th>
              <th className="py-3 px-3 text-right">Value</th>
              <th className="py-3 px-3 text-right">Active Median</th>
              <th className="py-3 px-3 text-right">Inactive Median</th>
              <th className="py-3 px-3 text-center">SAR Alignment</th>
              <th className="py-3 px-3">Biochemical Rationale</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line-soft">
            {descriptors.map((d) => {
              const isAlignActive = d.direction === "aligns_with_active";
              const isAlignInactive = d.direction === "aligns_with_inactive";

              return (
                <tr key={d.name} className="hover:bg-paper transition">
                  <td className="py-3 px-3 font-medium text-ink">{d.display_name}</td>
                  <td className="py-3 px-3 text-right font-mono font-semibold text-ink">
                    {d.value}
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-ink-soft">
                    {d.active_median}
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-ink-faint">
                    {d.inactive_median}
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        isAlignActive
                          ? "bg-orange-100 text-orange-800 border border-orange-300"
                          : isAlignInactive
                            ? "bg-slate-100 text-slate-700 border border-slate-300"
                            : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {isAlignActive ? "Antagonist-like" : isAlignInactive ? "Inactive-like" : "Neutral"}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-xs text-ink-soft max-w-xs">{d.interpretation}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="mt-5 text-xs text-ink-faint leading-relaxed">
        * Based on continuous RDKit descriptors evaluated alongside 2,048-bit Chiral Morgan ECFP4, 167-bit MACCS keys, and 512-bit Atom Pair topological fingerprints.
      </p>
    </div>
  );
}
