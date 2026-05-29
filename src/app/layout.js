import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata = {
  title: "Komorebi Matcha Bar | Pure Zen, Whisked for You",
  description: "Experience premium, ceremonial-grade stone-ground matcha sourced directly from Uji, Kyoto. Interactive matcha quiz, visual menu, and our exclusive Matcha Whisking Simulator.",
  keywords: "matcha, matcha bar, ceremonial matcha, komorebi matcha, tea ceremony, uji matcha, matcha latte",
  authors: [{ name: "Komorebi Matcha Bar" }],
  openGraph: {
    title: "Komorebi Matcha Bar | Pure Zen, Whisked for You",
    description: "Experience premium, ceremonial-grade stone-ground matcha sourced directly from Uji, Kyoto.",
    url: "https://komorebi-matcha.cz",
    siteName: "Komorebi Matcha Bar",
    locale: "cs_CZ",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="cs" className={`${playfair.variable} ${outfit.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
