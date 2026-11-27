type GateState = "idle" | "analyzing" | "antagonist" | "non_antagonist";

interface GateIconProps {
  state: GateState;
  className?: string;
}

/**
 * TRPV1-Safe's signature visual: a schematic cross-section of the TRPV1
 * tetrameric vanilloid pore and lower S6 gate.
 *   idle:           pore at rest, neutral ember tone
 *   analyzing:      gate pulsing while 2,747D feature vector is evaluated
 *   antagonist:     gate locked closed by antagonist in the S3-S4-S6 vanilloid pocket
 *   non_antagonist: open pore permitting cation permeation
 */
export function GateIcon({ state, className = "" }: GateIconProps) {
  const isAntagonist = state === "antagonist";
  const isNonAntagonist = state === "non_antagonist";

  const strokeColor = isAntagonist ? "#EA580C" : isNonAntagonist ? "#0D9488" : "#0F172A";
  const leftGateRotation = isAntagonist
    ? "rotate(0deg)"
    : state === "idle"
      ? "rotate(-10deg)"
      : "rotate(-25deg)";
  const rightGateRotation = isAntagonist
    ? "rotate(0deg)"
    : state === "idle"
      ? "rotate(10deg)"
      : "rotate(25deg)";

  return (
    <svg
      viewBox="0 0 200 220"
      className={className}
      role="img"
      aria-label={
        isAntagonist
          ? "Illustration of a locked closed TRPV1 channel pore (Antagonist bound)"
          : isNonAntagonist
            ? "Illustration of an open TRPV1 channel pore"
            : "Illustration of a TRPV1 channel vanilloid gate"
      }
    >
      {/* Lipid bilayer - Upper Leaflet */}
      <line x1="20" y1="58" x2="180" y2="58" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
      <line x1="20" y1="72" x2="180" y2="72" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />

      {/* Lipid bilayer - Lower Leaflet */}
      <line x1="20" y1="150" x2="180" y2="150" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
      <line x1="20" y1="164" x2="180" y2="164" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />

      {/* S5-P-loop-S6 Selectivity Filter & Outer Pore Walls */}
      <path d="M 80 50 L 80 142" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" />
      <path d="M 120 50 L 120 142" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" />

      {/* Vanilloid Binding Cavity (S3/S4/S6 pocket) indication */}
      <circle cx="68" cy="115" r="9" fill={isAntagonist ? "#FFEDD5" : "#F1F5F9"} stroke={isAntagonist ? "#EA580C" : "#94A3B8"} strokeWidth="2.5" />
      <circle cx="132" cy="115" r="9" fill={isAntagonist ? "#FFEDD5" : "#F1F5F9"} stroke={isAntagonist ? "#EA580C" : "#94A3B8"} strokeWidth="2.5" />

      {/* S6 Lower Gate activation leaflets */}
      <g className={state === "analyzing" ? "origin-[100px_145px] animate-pulse" : ""}>
        <line
          x1="100"
          y1="145"
          x2="74"
          y2="128"
          stroke={strokeColor}
          strokeWidth="9"
          strokeLinecap="round"
          style={{
            transform: leftGateRotation,
            transformOrigin: "100px 145px",
            transition: "transform 400ms ease",
          }}
        />
        <line
          x1="100"
          y1="145"
          x2="126"
          y2="128"
          stroke={strokeColor}
          strokeWidth="9"
          strokeLinecap="round"
          style={{
            transform: rightGateRotation,
            transformOrigin: "100px 145px",
            transition: "transform 400ms ease",
          }}
        />
      </g>

      {/* Ca2+ / Na+ Ion Representation */}
      {isNonAntagonist ? (
        <g>
          <circle cx="100" cy="184" r="8" fill="#0D9488" />
          <text x="100" y="187.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">Ca²⁺</text>
        </g>
      ) : isAntagonist ? (
        <g>
          <circle cx="100" cy="85" r="8" fill="#EA580C" />
          <text x="100" y="88.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">Ca²⁺</text>
          {/* Barrier cross */}
          <line x1="94" y1="145" x2="106" y2="145" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
        </g>
      ) : (
        <circle cx="100" cy="85" r="7" fill="#64748B" opacity="0.6" />
      )}
    </svg>
  );
}
