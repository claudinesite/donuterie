import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const cottorway = localFont({
  src: [
    { path: "./fonts/cottorway-regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/cottorway-bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-cottorway",
  display: "swap",
});

const dazzle = localFont({
  src: "./fonts/dazzle-bold.otf",
  variable: "--font-dazzle",
  display: "swap",
});

const title = "Le Petit Bleu, donuts artisanaux à Moncton";
const description =
  "Dix donuts artisanaux et du café de spécialité à Moncton. Compose ta boîte de 6, 12 ou 24 et passe la chercher.";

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
      className={`${cottorway.variable} ${dazzle.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white">
        {children}
      </body>
    </html>
  );
}
