"use client";

import Image from "next/image";

import { showPrices } from "./business";
import { Draft } from "./Draft";
import { display, formatPrice } from "./format";
import { useLanguage } from "./LanguageProvider";
import { coffees, type Drink, lattes } from "./products";

function DrinkList({ title, drinks }: { title: string; drinks: readonly Drink[] }) {
  const { language } = useLanguage();
  return (
    <div>
      <h3 className="text-[19px] font-bold text-pb-honey">{title}</h3>
      <ul className="mt-2">
        {drinks.map((drink) => (
          <li key={drink.name.fr} className="flex items-baseline justify-between gap-5 border-b border-white/25 py-3.5">
            <div>
              <p className="font-heading text-[clamp(22px,1.9vw,30px)] leading-[1.05]">{display(drink.name[language])}</p>
              <p className="mt-1 text-[16px] leading-snug text-white/85">{drink.note[language]}</p>
            </div>
            {showPrices ? <p className="shrink-0 text-[19px] font-bold">{formatPrice(drink.price, language)}</p> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Coffee() {
  const { language } = useLanguage();
  const fr = language === "fr";
  return (
    <section id="cafe" className="scroll-mt-16 bg-pb-deep text-white lg:grid lg:grid-cols-[minmax(0,.8fr)_1.2fr]">
      <div className="relative h-[110vw] max-h-[640px] lg:h-auto lg:max-h-none">
        <Image
          src="/petit-bleu/cafe.webp"
          alt={fr ? "Latte dans une tasse bleue et donut au sucre" : "Latte in a blue cup with a sugared donut"}
          fill
          sizes="(max-width: 1023px) 100vw, 40vw"
          className="object-cover"
        />
      </div>
      <div className="px-5 py-16 lg:px-[5vw] lg:py-28">
        <h2 className="pb-title">{display(fr ? "Et le café qui va avec" : "And coffee to go with it")}</h2>
        {showPrices ? <p className="mt-5"><Draft>{fr ? "carte et prix à confirmer" : "menu and prices to confirm"}</Draft></p> : null}
        <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          <DrinkList title={fr ? "Cafés" : "Coffee"} drinks={coffees} />
          <DrinkList title={fr ? "Lattes et thés" : "Lattes and teas"} drinks={lattes} />
        </div>
      </div>
    </section>
  );
}
