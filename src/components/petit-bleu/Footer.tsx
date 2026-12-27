"use client";

import { instagramUrl } from "./business";
import { Drip } from "./Drip";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { language } = useLanguage();
  const fr = language === "fr";
  return (
    <>
      <Drip className="text-pb-sky" />
      <footer className="overflow-hidden pb-grain bg-pb-blue px-5 pt-[clamp(150px,16vw,250px)] pb-10 text-white lg:px-14">
        <p className="text-center pb-hand text-[clamp(64px,11vw,168px)] leading-[0.9] whitespace-nowrap">Le petit bleu</p>
        <div className="mt-12 flex flex-col gap-x-8 gap-y-1 text-pb-ink text-[19px] sm:flex-row sm:items-center">
          <p className="py-2 sm:mr-auto">{fr ? "Donuts artisanaux, Moncton" : "Handmade donuts, Moncton"}</p>
          <a href="#boite" className="py-2 underline-offset-4 hover:underline">{fr ? "Commander" : "Order"}</a>
          <a href={instagramUrl} target="_blank" rel="noreferrer" className="py-2 underline-offset-4 hover:underline">Instagram</a>
        </div>
      </footer>
    </>
  );
}
