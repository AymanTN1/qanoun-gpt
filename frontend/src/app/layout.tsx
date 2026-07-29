import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Qanoun.ma — Consultation Juridique Intelligente | قانون.ما",
  description:
    "Plateforme LegalTech marocaine offrant des consultations juridiques automatisées, fiables et sourcées basées sur le droit marocain. Disponible en Darija, Arabe et Français.",
  keywords: [
    "consultation juridique",
    "droit marocain",
    "LegalTech",
    "Maroc",
    "قانون",
    "استشارة قانونية",
    "darija",
  ],
  authors: [{ name: "Qanoun.ma" }],
  openGraph: {
    title: "Qanoun.ma — Consultation Juridique Intelligente",
    description:
      "Consultez le droit marocain instantanément. IA sourcée, fiable, en Darija.",
    locale: "fr_MA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" dir="ltr">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
