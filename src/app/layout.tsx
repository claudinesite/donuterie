import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const anton = localFont({
  src: "./fonts/anton-latin.woff2",
  variable: "--font-anton",
  weight: "400",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  variable: "--font-dm-sans",
  weight: "100 1000",
  display: "swap",
});

const title = "Le Petit Bleu, donuts artisanaux à Moncton";
const description =
  "Dix donuts artisanaux et du café de spécialité à Moncton. Compose ta boîte de 6, 12 ou 24 et passe la chercher.";

/** Polices du hero d'origine. */
const dazzle = localFont({
  src: "./fonts/dazzle-bold.otf",
  variable: "--font-dazzle",
  display: "swap",
});

const cottorway = localFont({
  src: "./fonts/cottorway-regular.otf",
  variable: "--font-cottorway",
  display: "swap",
});

const caveat = localFont({
  src: "./fonts/caveat-latin.woff2",
  variable: "--font-caveat",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lepetitbleu.vercel.app"),
  title,
  description,
  openGraph: { title, description, locale: "fr_CA", type: "website", images: ["/petit-bleu/partage.jpg"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${anton.variable} ${dmSans.variable} ${caveat.variable} ${dazzle.variable} ${cottorway.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white">
        {children}
      </body>
    </html>
  );
}
