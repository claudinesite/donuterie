"use client";

import Image from "next/image";
import { useRef } from "react";

import { business, instagramUrl } from "./business";
import { display } from "./format";
import { useLanguage } from "./LanguageProvider";
import { gsap, useGSAP } from "./motion";

const photos = [
  { src: "donut-bleu", fr: "Donut au glaçage bleu et éclats de sucre", en: "Blue glazed donut with sugar flakes" },
  { src: "trio", fr: "Trois donuts et un café à emporter", en: "Three donuts and a takeaway coffee" },
  { src: "pistache", fr: "Donut à la pistache", en: "Pistachio donut" },
  { src: "boite-six", fr: "Boîte de six donuts ouverte", en: "Open box of six donuts" },
] as const;

export function Gallery() {
  const { language } = useLanguage();
  const fr = language === "fr";
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo("[data-photo]", { scale: 1.22 }, {
        scale: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom 60%", scrub: 0.6 },
      });
    });
    return () => media.revert();
  }, { scope: ref });

  return (
    <section ref={ref} className="bg-white text-pb-ink">
      <div className="flex flex-col gap-6 px-5 pt-20 pb-10 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:pt-28 lg:pb-14">
        <h2 className="pb-title max-w-[13ch] text-pb-deep">{display(fr ? "Les prochains sortent ici" : "The next ones land here")}</h2>
        <p className="max-w-[34ch] text-[19px] leading-[1.5]">
          {fr ? "Nouvelles saveurs et fournées du jour, d’abord sur Instagram : " : "New flavours and today’s batch, first on Instagram: "}
          <a href={instagramUrl} target="_blank" rel="noreferrer" className="font-bold text-pb-deep underline underline-offset-4">@{business.instagram}</a>
        </p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        {photos.map((photo) => (
          <div key={photo.src} className="relative aspect-[3/4] overflow-hidden lg:aspect-auto lg:h-[min(46vw,680px)]">
            <Image data-photo src={`/petit-bleu/${photo.src}.webp`} alt={photo[language]} fill sizes="(max-width: 1023px) 50vw, 36vw" className="object-cover object-[50%_72%] will-change-transform" />
          </div>
        ))}
      </div>
    </section>
  );
}
