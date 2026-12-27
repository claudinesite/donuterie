"use client";

import { instagramUrl } from "./business";
import { Drip } from "./Drip";
import { display } from "./format";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { language } = useLanguage();
  const fr = language === "fr";
  return (
    <>
      <Drip className="text-pb-sky" />
      <footer className="overflow-hidden bg-pb-blue px-5 pt-[clamp(150px,16vw,250px)] pb-24 text-white lg:px-10">
        <p className="text-center font-heading text-[12.1vw] leading-[0.85] whitespace-nowrap">{display("Le petit bleu")}</p>
        <div className="mt-12 flex flex-col gap-x-8 gap-y-1 text-[19px] font-bold sm:flex-row sm:items-center">
          <p className="py-2 sm:mr-auto">{fr ? "Donuts artisanaux, Moncton" : "Handmade donuts, Moncton"}</p>
          <a href="#boite" className="py-2 underline-offset-4 hover:underline">{fr ? "Commander" : "Order"}</a>
          <a href={instagramUrl} target="_blank" rel="noreferrer" className="py-2 underline-offset-4 hover:underline">Instagram</a>
          <a href="https://ryanmac.com" target="_blank" rel="noreferrer" className="py-2 underline-offset-4 hover:underline">{fr ? "Site par RyanMac" : "Site by RyanMac"}</a>
        </div>
      </footer>
    </>
  );
}
