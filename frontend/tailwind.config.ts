import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F8FAFC",
        "paper-dim": "#F1F5F9",
        ink: "#0F172A",
        "ink-soft": "#334155",
        "ink-faint": "#64748B",
        line: "#CBD5E1",
        "line-soft": "#E2E8F0",
        accent: "#EA580C",
        "accent-deep": "#9A3412",
        "accent-soft": "#FFEDD5",
        risk: "#DC2626",
        "risk-soft": "#FEE2E2",
        safe: "#0D9488",
        "safe-soft": "#CCFBF1",
        amber: "#D97706",
        "amber-soft": "#FEF3C7",
        panel: "#0B1329",
        "panel-soft": "#1E293B",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "14px",
        xl: "20px",
      },
      boxShadow: {
        card: "0 1px 3px rgba(15, 23, 42, 0.05), 0 10px 25px rgba(15, 23, 42, 0.06)",
        lift: "0 6px 16px rgba(15, 23, 42, 0.08), 0 20px 48px rgba(15, 23, 42, 0.10)",
      },
      maxWidth: {
        content: "1180px",
      },
    },
  },
  plugins: [],
};

export default config;
