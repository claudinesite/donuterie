"use client";

import { isPreview } from "./business";
import { useLanguage } from "./LanguageProvider";

/** Étiquette visible en local seulement : signale une donnée que la boutique doit valider. */
export function Draft({ children }: { children?: string }) {
  const { language } = useLanguage();
  if (!isPreview) return null;
  return (
    <span className="inline-block shrink-0 rounded-md border border-dashed border-current px-2 py-0.5 align-middle font-sans text-[13px] leading-snug font-normal normal-case">
      {children ?? (language === "fr" ? "à confirmer" : "to confirm")}
    </span>
  );
}
