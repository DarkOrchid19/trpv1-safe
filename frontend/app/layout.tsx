import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TRPV1-Safe — SOTA AI-Powered TRPV1 Antagonist Screening Platform",
  description:
    "Screen small molecules for TRPV1 channel antagonism. SOTA Super-Ensemble model trained on 3,095 curated compounds (0.8524 Scaffold CV ROC-AUC, 0.8961 10-Fold CV ROC-AUC) with applicability domain verification and molecular SAR explainability.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..700&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
