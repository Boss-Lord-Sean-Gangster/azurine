import { Bodoni_Moda, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], weight: ["400", "500"], variable: "--font-bodoni", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-manrope", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains", display: "swap" });

export const metadata = {
  title: "Azurine · Night Swim",
  description: "Pear-cut Paraíba tourmaline set in 18K white gold. The Night Swim collection by Azurine, Mumbai.",
  openGraph: { title: "Azurine · Night Swim", images: ["/img/poster.webp"] },
};

export const viewport = { themeColor: "#06090B", viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${manrope.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Hide reveal-on-scroll blocks only when JS is running, so the page still reads without it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="preload" as="image" href="/frames/f001.webp" />
      </head>
      <body>{children}</body>
    </html>
  );
}
