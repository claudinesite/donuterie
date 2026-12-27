"use client";

import { showHours } from "./business";
import { Draft } from "./Draft";
import { Drip } from "./Drip";
import { display, openingStatus } from "./format";
import { useLanguage } from "./LanguageProvider";
import { SwingingDonut } from "./SwingingDonut";
import { useNow } from "./useNow";

export function Hero() {
  const { language } = useLanguage();
  const fr = language === "fr";
  const now = useNow();
  const status = showHours && now ? openingStatus(now, language) : null;

  return (
    <>
      <section id="accueil" className="pb-hero relative isolate z-20 overflow-hidden bg-pb-blue text-white">
        <h1 className="sr-only">
          {fr ? "Le Petit Bleu, donuts artisanaux à Moncton" : "Le Petit Bleu, handmade donuts in Moncton"}
        </h1>
        <div aria-hidden="true" className="pb-hero-word font-heading">
          <span className="pb-hero-first">
            D<span className="pb-hero-o"><SwingingDonut alt="" /></span>
          </span>
          <span className="pb-hero-second">NUTS</span>
        </div>

        <div className="pb-hero-foot">
          <p className="font-heading text-[clamp(30px,3.5vw,54px)] leading-[1.02] text-balance">
            {display(fr ? "Artisanaux, faits à Moncton" : "Handmade in Moncton")}
          </p>
          <div className="lg:justify-self-end">
            <p className="max-w-[36ch] text-[19px] leading-[1.4] font-bold lg:text-[21px]">
              {fr
                ? "Pâte moelleuse, glaçage généreux, café de spécialité. Compose ta boîte, on s’occupe du reste."
                : "Fluffy dough, generous glaze, specialty coffee. Fill your box and we’ll do the rest."}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5 sm:gap-3">
              <a href="#boite" className="pb-button h-14 px-4 text-[16px] sm:px-7 sm:text-[18px]">{fr ? "Composer ma boîte" : "Fill my box"}</a>
              <a href="#donuts" className="pb-button-ghost h-14 px-4 text-[16px] sm:px-7 sm:text-[18px]">{fr ? "Voir les donuts" : "See the donuts"}</a>
            </div>
            <p className="mt-5 flex min-h-7 items-center gap-2.5 text-[18.7px] leading-tight font-bold">
              {status ? (
                <>
                  <span aria-hidden="true" className={`size-3 rounded-full ${status.open ? "bg-pb-honey" : "border-[3px] border-white"}`} />
                  {status.label} <Draft />
                </>
              ) : null}
            </p>
          </div>
        </div>
      </section>
      <Drip className="z-20 text-pb-blue" />
    </>
  );
}
