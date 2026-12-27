"use client";

import { useRef } from "react";

import { business, instagramMessageUrl, isPreview, showHours } from "./business";
import { Draft } from "./Draft";
import { dayName, formatRange, openingStatus, shopClock } from "./format";
import { useLanguage } from "./LanguageProvider";
import { gsap, useGSAP } from "./motion";
import { Title } from "./Title";
import { useNow } from "./useNow";

const weekOrder = [1, 2, 3, 4, 5, 6, 0] as const;

export function Visit() {
  const { language } = useLanguage();
  const fr = language === "fr";
  const now = useNow();
  const ref = useRef<HTMLElement>(null);
  const today = now ? shopClock(now).day : null;
  const status = now ? openingStatus(now, language) : null;

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo("[data-awning]", { scaleY: 0.25 }, {
        scaleY: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "top 35%", scrub: 0.5 },
      });
    });
    return () => media.revert();
  }, { scope: ref });

  return (
    <section ref={ref} id="visite" className="relative scroll-mt-16 bg-pb-sky text-pb-ink">
      <div data-awning aria-hidden="true" className="pb-awning" />
      <div className={`grid gap-14 px-5 pt-12 pb-24 lg:gap-[6vw] lg:px-10 lg:pt-20 lg:pb-32 ${showHours ? "lg:grid-cols-[1fr_1.1fr]" : ""}`}>
        <div>
          <Title className="text-pb-deep" outline={fr ? "Passe" : "Come"} hand={fr ? "nous voir" : "see us"} />
          <address className="mt-7 text-[clamp(21px,1.8vw,26px)] leading-[1.4] not-italic">
            {business.address ?? (fr ? "Moncton, Nouveau-Brunswick" : "Moncton, New Brunswick")}
            {!business.address && isPreview ? <><br /><Draft>{fr ? "adresse exacte à ajouter" : "exact address to add"}</Draft></> : null}
          </address>
          {business.phone ? (
            <p className="mt-3 text-[22px]"><a className="underline underline-offset-4" href={`tel:+1${business.phone.replace(/\D/g, "")}`}>{business.phone}</a></p>
          ) : isPreview ? <p className="mt-3"><Draft>{fr ? "téléphone de Moncton à ajouter" : "Moncton phone to add"}</Draft></p> : null}
          <div className="mt-8 flex flex-wrap gap-3">
            {business.address ? (
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${business.name}, ${business.address}`)}`} target="_blank" rel="noreferrer" className="pb-button h-14 px-7 text-[18px]">
                {fr ? "Itinéraire" : "Directions"}
              </a>
            ) : null}
            <a href={instagramMessageUrl} target="_blank" rel="noreferrer" className="pb-button h-14 px-7 text-[18px]">{fr ? "Nous écrire" : "Message us"}</a>
          </div>
        </div>

        {showHours ? (
          <div>
            <p className="flex min-h-8 flex-wrap items-center gap-3 text-[20px]">{status?.label} <Draft>{fr ? "horaires à confirmer" : "hours to confirm"}</Draft></p>
            <table className="mt-4 w-full text-left">
              <caption className="sr-only">{fr ? "Horaires d’ouverture" : "Opening hours"}</caption>
              <tbody>
                {weekOrder.map((day) => {
                  const hours = business.hours.week[day];
                  const isToday = day === today;
                  return (
                    <tr key={day} aria-current={isToday ? "date" : undefined} className={`border-b border-pb-deep/25 text-[clamp(16px,4.8vw,19px)] lg:text-[clamp(19px,1.7vw,25px)] ${isToday ? "bg-pb-deep text-white" : ""}`}>
                      <th scope="row" className="px-2.5 py-3 font-normal first-letter:uppercase lg:px-4"><span className="inline-block first-letter:uppercase">{dayName(day, language)}</span></th>
                      <td className="px-2.5 py-3 text-right whitespace-nowrap lg:px-4">{formatRange(hours, language)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>
    </section>
  );
}
