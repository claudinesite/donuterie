"use client";

import Image from "next/image";
import { useRef } from "react";

import { business, instagramUrl } from "./business";
import { useLanguage } from "./LanguageProvider";
import { gsap, useGSAP } from "./motion";
import { Title } from "./Title";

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
    <section ref={ref} className="pb-section bg-white text-pb-ink">
      <div className="pb-wrap flex flex-col gap-6 pb-12 lg:flex-row lg:items-start lg:justify-between lg:pb-20">
        <Title className="text-pb-deep" first={fr ? "Les prochains" : "The next ones"} second={fr ? "sortent ici" : "land here"} />
        <p className="max-w-[34ch] text-[19px] leading-[1.6] lg:pt-4">
          {fr ? "Nouvelles saveurs et fournées du jour, d’abord sur Instagram : " : "New flavours and today’s batch, first on Instagram: "}
          <a href={instagramUrl} target="_blank" rel="noreferrer" className="text-pb-deep underline underline-offset-4">@{business.instagram}</a>
        </p>
      </div>
      <div className="pb-wrap grid grid-cols-2 gap-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-5">
        {photos.map((photo) => (
          <div key={photo.src} className="relative aspect-[3/4] overflow-hidden rounded-[22px] lg:aspect-auto lg:h-[min(40vw,560px)] lg:rounded-[28px]">
            <Image data-photo src={`/petit-bleu/${photo.src}.webp`} alt={photo[language]} fill sizes="(max-width: 1023px) 50vw, 36vw" className="object-cover object-[50%_72%] will-change-transform" />
          </div>
        ))}
      </div>
    </section>
  );
}
