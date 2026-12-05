import type { Metadata } from "next";
import "./globals.css";
import "./email-styles.css";

export const metadata: Metadata = {
  title: "Vexdou — Founder of Tavort Company",
  description:
    "The personal portfolio of Vexdou, founder of Tavort Company. Explore DL-Tavort, QuickDL, Numelixa and digital projects.",
  keywords: ["Vexdou", "Tavort Company", "DL-Tavort", "QuickDL", "Numelixa", "developer", "digital products"],
  authors: [{ name: "VEXDOU" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
