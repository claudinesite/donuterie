"use client";

import Image from "next/image";

import { useLanguage } from "./LanguageProvider";
import { useOrder } from "./OrderProvider";
import { donutImage } from "./products";

/** Rangée dans le flux, au bas de la page : elle ne flotte jamais au-dessus du contenu. */
export function MyBox() {
  const { language } = useLanguage();
  const { picks, size } = useOrder();
  if (picks.length === 0) return null;

  return (
    <div className="flex justify-center bg-pb-sky px-5 pb-20">
      <a href="#boite" className="flex h-16 items-center gap-4 rounded-full bg-pb-honey pr-7 pl-4 text-pb-ink transition-colors hover:bg-pb-honey-light">
        <span className="flex pl-3" aria-hidden="true">
          {picks.slice(-3).map((id, index) => (
            <Image key={`${picks.length}-${index}`} src={donutImage(id)} alt="" width={44} height={44} className="-ml-3 size-11" />
          ))}
        </span>
        <span className="text-[16px] whitespace-nowrap">
          {language === "fr" ? `Ma boîte, ${picks.length} sur ${size}` : `My box, ${picks.length} of ${size}`}
        </span>
      </a>
    </div>
  );
}
