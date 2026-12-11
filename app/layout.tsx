import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cobey · Software Developer",
  description:
    "Cobey is a computer science student at North Carolina A&T building apps, bots, websites and AI tools.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@600;700;800&family=Anton&family=Instrument+Serif:ital@1&display=swap"
        />
      </head>
      <body style={{ margin: 0, background: "#0A0A0C" }}>{children}</body>
    </html>
  );
}
