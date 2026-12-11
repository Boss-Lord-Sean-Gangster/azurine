
import localFont from "next/font/local";
import "./globals.css";

const bodoni = localFont({
  src: [
    {
      path: "../public/fonts/bodoni.ttf",
      weight: "400 900",
      style: "normal",
    },
    {
      path: "../public/fonts/bodoni-italic.ttf",
      weight: "400 900",
      style: "italic",
    },
  ],
  variable: "--font-bodoni",
  display: "swap",
});

const manrope = localFont({
  src: "../public/fonts/manrope.ttf",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});

const mono = localFont({
  src: "../public/fonts/jetbrains.ttf",
  weight: "100 800",
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata = {
  title: "Azurine · Night Swim",
  description:
    "Pear-cut Paraíba tourmaline set in 18K white gold. The Night Swim collection by Azurine, Mumbai.",
  openGraph: {
    title: "Azurine · Night Swim",
    images: ["/img/poster.webp"],
  },
};

export const viewport = {
  themeColor: "#06090B",
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${manrope.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <link rel="preload" as="image" href="/frames/f001.webp" />
      </head>
      <body>{children}</body>
    </html>
  );
}
