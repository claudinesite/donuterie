"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { useLanguage } from "./LanguageProvider";
import { useOrder } from "./OrderProvider";
import { donutImage } from "./products";

/** Reste au bas de l'écran dès le premier donut choisi, et s'efface devant la boîte. */
export function OrderBar() {
  const { language } = useLanguage();
  const { picks, size } = useOrder();
  const [isBoxVisible, setIsBoxVisible] = useState(false);

  useEffect(() => {
    const box = document.getElementById("boite");
    if (!box) return;
    const observer = new IntersectionObserver(([entry]) => setIsBoxVisible(entry.isIntersecting), { rootMargin: "0px 0px -55% 0px" });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  const isShown = picks.length > 0 && !isBoxVisible;

  return (
    <div inert={!isShown} className={`fixed inset-x-0 bottom-4 z-30 flex justify-center px-4 transition-transform duration-500 ease-[cubic-bezier(.3,1.4,.5,1)] ${isShown ? "" : "translate-y-[150%]"}`}>
      <a href="#boite" className="flex h-16 items-center gap-4 rounded-full bg-pb-honey pr-7 pl-4 text-pb-ink shadow-[0_12px_32px_rgba(5,46,53,.32)] transition-colors hover:bg-pb-honey-light">
        <span className="flex pl-3" aria-hidden="true">
          {picks.slice(-3).map((id, index) => (
            <Image key={`${picks.length}-${index}`} src={donutImage(id)} alt="" width={44} height={44} className="-ml-3 size-11" />
          ))}
        </span>
        <span aria-live="polite" className="text-[18px] font-bold whitespace-nowrap">
          {language === "fr" ? `Ma boîte, ${picks.length} sur ${size}` : `My box, ${picks.length} of ${size}`}
        </span>
      </a>
    </div>
  );
}
