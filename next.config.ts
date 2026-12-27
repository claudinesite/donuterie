import type { NextConfig } from "next";

/** `npm run preview:static` : aperçu privé en fichiers statiques, avec les mentions « à confirmer ». */
const isStaticPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

const nextConfig: NextConfig = isStaticPreview
  ? { output: "export", distDir: ".next-preview", images: { unoptimized: true } }
  : {};

export default nextConfig;
