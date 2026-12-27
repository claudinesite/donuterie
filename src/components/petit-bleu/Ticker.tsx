"use client";

import { useLanguage } from "./LanguageProvider";

type TickerProps = { fr: readonly string[]; en: readonly string[]; className: string; isReversed?: boolean };

/** Bande défilante. Elle s'arrête au survol, et ne bouge pas si l'animation est réduite. */
export function Ticker({ fr, en, className, isReversed = false }: TickerProps) {
  const { language } = useLanguage();
  const items = language === "fr" ? fr : en;
  return (
    <div className={`pb-ticker pb-display ${className}`}>
      <div className={`pb-ticker-track ${isReversed ? "[animation-direction:reverse]" : ""}`}>
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0">
            {items.map((item) => (
              <li key={item} className="flex items-center whitespace-nowrap">
                {item}
                <span aria-hidden="true" className="pb-ring" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
