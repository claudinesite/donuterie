"use client";

import Image from "next/image";
import { type MouseEvent, useRef } from "react";

import { business, showPrices } from "./business";
import { Draft } from "./Draft";
import { formatPrice } from "./format";
import { useLanguage } from "./LanguageProvider";
import { gsap, useGSAP } from "./motion";
import { useOrder } from "./OrderProvider";
import { type Donut, donutImage, donuts } from "./products";
import { Title } from "./Title";

/** Le donut choisi s'envole vers « Ma boîte », dans l'en-tête. */
function flyToBox(tile: HTMLElement | null) {
  const image = tile?.querySelector("img");
  const target = document.getElementById("ma-boite")?.getBoundingClientRect();
  if (!image || !target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const from = image.getBoundingClientRect();
  const clone = image.cloneNode() as HTMLImageElement;
  clone.removeAttribute("srcset");
  clone.src = image.currentSrc;
  clone.className = "pointer-events-none fixed z-[70] max-w-none";
  clone.alt = "";
  gsap.set(clone, { position: "fixed", left: from.left, top: from.top, width: from.width, height: from.height });
  document.body.append(clone);
  gsap.to(clone, { x: target.left + target.width / 2 - from.left - from.width / 2, duration: 0.6, ease: "power1.in" });
  gsap.to(clone, {
    y: target.top + target.height / 2 - from.top - from.height / 2, scale: 0.14, rotation: 200, duration: 0.6, ease: "back.in(1.1)",
    onComplete: () => clone.remove(),
  });
}

function Tile({ donut }: { donut: Donut }) {
  const { language } = useLanguage();
  const { add, picks, remove } = useOrder();
  const fr = language === "fr";
  const count = picks.filter((id) => id === donut.id).length;
  const isFull = picks.length >= 24;
  const name = donut.name[language];
  const addOne = (event: MouseEvent<HTMLButtonElement>) => {
    flyToBox(event.currentTarget.closest("li"));
    add(donut.id);
  };

  return (
    <li className={`group relative flex flex-col rounded-[22px] px-3.5 pt-5 pb-4 text-pb-ink sm:px-6 lg:rounded-[28px] lg:px-5 lg:pt-7 lg:pb-5 lg:nth-[5n+2]:translate-y-12 lg:nth-[5n+4]:translate-y-12 ${donut.tile}`}>
      <div data-donut className="mx-auto w-[min(100%,340px)] will-change-transform">
        <Image
          src={donutImage(donut.id)}
          alt={fr ? `Donut ${name.toLowerCase()}` : `${name} donut`}
          width={640}
          height={640}
          sizes="(max-width: 1023px) 46vw, 20vw"
          className="h-auto w-full drop-shadow-[0_22px_16px_rgba(70,30,0,.28)] transition-transform duration-500 ease-[cubic-bezier(.3,1.5,.5,1)] group-hover:-translate-y-2 group-hover:scale-[1.07]"
        />
      </div>
      <h3 className="pb-display mt-3 text-[clamp(20px,1.55vw,24px)] leading-[1.15]">{name}</h3>
      <p className="mt-1.5 text-[15px] leading-[1.45]">{donut.description[language]}</p>
      {donut.nuts ? (
        <p className="mt-1.5 text-[15px] leading-[1.35] underline decoration-1 underline-offset-4">{fr ? "Contient des fruits à coque" : "Contains tree nuts"}</p>
      ) : null}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-1.5 gap-y-2.5 pt-5">
        {showPrices ? (
          <p className="text-[17px]">{formatPrice(business.prices[donut.kind], language)}</p>
        ) : null}
        {count === 0 ? (
          <button
            type="button"
            disabled={isFull}
            aria-label={fr ? `Ajouter ${name} à ma boîte` : `Add ${name} to my box`}
            className="h-11 cursor-pointer rounded-full bg-pb-ink px-4 text-[15px] lg:px-5 text-white transition-colors hover:bg-pb-deep disabled:cursor-not-allowed disabled:opacity-50"
            onClick={addOne}
          >
            {fr ? "Ajouter" : "Add"}
          </button>
        ) : (
          <div className="flex h-11 items-center rounded-full bg-pb-ink text-white">
            <button type="button" aria-label={fr ? `Retirer un donut ${name}` : `Remove one ${name}`} className="h-11 w-9 cursor-pointer lg:w-11 text-[19px] leading-none" onClick={() => remove(donut.id)}>−</button>
            <span aria-live="polite" className="min-w-5 text-center text-[16px]">{count}</span>
            <button type="button" disabled={isFull} aria-label={fr ? `Ajouter un donut ${name}` : `Add one more ${name}`} className="h-11 w-9 cursor-pointer lg:w-11 text-[19px] leading-none disabled:cursor-not-allowed disabled:opacity-50" onClick={addOne}>+</button>
          </div>
        )}
      </div>
    </li>
  );
}

export function DonutWall() {
  const { language } = useLanguage();
  const fr = language === "fr";
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-donut]").forEach((donut, index) => {
        const direction = index % 2 ? 1 : -1;
        gsap.fromTo(donut, { rotation: 24 * direction }, {
          rotation: -14 * direction,
          ease: "none",
          scrollTrigger: { trigger: donut, start: "top bottom", end: "bottom top", scrub: 0.5 },
        });
      });
    });
    return () => media.revert();
  }, { scope: ref });

  return (
    <section ref={ref} id="donuts" className="scroll-mt-16 bg-white pb-section text-pb-ink">
      <div className="pb-wrap flex flex-col gap-x-16 gap-y-6 pb-12 lg:flex-row lg:items-start lg:justify-between lg:pb-20">
        <Title className="text-pb-deep lg:shrink-0" first={fr ? "Dix donuts," : "Ten donuts,"} second={fr ? "zéro raison de choisir" : "no reason to choose"} />
        <div className="max-w-[32ch] text-[17px] leading-[1.6] lg:pt-4">
          <p>
            {fr
              ? "Ajoute tes préférés, ils tombent directement dans ta boîte de 6, 12 ou 24."
              : "Add your favourites and they drop straight into your box of 6, 12 or 24."}
          </p>
          {showPrices ? <p className="mt-2"><Draft>{fr ? "prix à confirmer" : "prices to confirm"}</Draft></p> : null}
        </div>
      </div>
      <ul className="pb-wrap grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5 lg:gap-x-5 lg:gap-y-6">
        {donuts.map((donut) => <Tile key={donut.id} donut={donut} />)}
      </ul>
      <p className="pb-wrap pt-10 text-[16px] leading-[1.6] lg:pt-28">
        {fr
          ? "Une allergie ? Écris-nous avant de commander pour connaître les ingrédients exacts."
          : "Any allergies? Message us before ordering to check the exact ingredients."}
      </p>
    </section>
  );
}
