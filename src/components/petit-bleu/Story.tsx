"use client";

import Image from "next/image";
import { useRef } from "react";

import { useLanguage } from "./LanguageProvider";
import { gsap, useGSAP } from "./motion";
import { Title } from "./Title";

export function Story() {
  const { language } = useLanguage();
  const fr = language === "fr";
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const scrollTrigger = { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.6 };
      gsap.fromTo("[data-stack]", { yPercent: 14, rotation: 5 }, { yPercent: -14, rotation: -4, ease: "none", scrollTrigger });
    });
    return () => media.revert();
  }, { scope: ref });

  return (
    <section ref={ref} id="histoire" className="relative overflow-hidden pb-grain bg-pb-blue text-white">
      <div className="pb-wrap grid items-center lg:h-[min(110svh,980px)] lg:grid-cols-[1.35fr_1fr]">
        <div className="relative z-10 pt-24 lg:py-20">
          <Title first={fr ? "Petits plaisirs," : "Small treats,"} second={fr ? "grands bonheurs" : "big smiles"} className="pb-title-large" />
          <p className="mt-6 max-w-[42ch] text-pb-ink text-[19px] leading-[1.4]">
            {fr
              ? "C’est écrit sur nos boîtes, et c’est toute l’idée : une pâte moelleuse, un glaçage généreux et une journée ordinaire qui devient meilleure."
              : "That’s the whole idea: fluffy dough, generous glaze, and an ordinary day that suddenly gets better."}
          </p>
        </div>
        <div className="relative mx-auto mt-4 h-[600px] w-[78%] sm:w-[420px] lg:h-full lg:w-full">
          <Image
            data-stack
            src="/petit-bleu/pile-donuts.webp"
            alt={fr ? "Pile de donuts glacés, dont deux croqués au cœur caramel" : "Stack of glazed donuts, two of them bitten to show a caramel centre"}
            width={471}
            height={1465}
            sizes="(max-width: 1023px) 320px, 420px"
            className="absolute top-[14%] left-1/2 -ml-[140px] h-auto w-[280px] max-w-none drop-shadow-[0_30px_30px_rgba(3,40,46,.4)] will-change-transform lg:-top-[20%] lg:-ml-[210px] lg:w-[400px]"
          />
        </div>
      </div>
    </section>
  );
}
