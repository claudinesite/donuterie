"use client";

import Image from "next/image";
import { type FormEvent, useRef, useState } from "react";

import { business, showHours, showPrices } from "./business";
import { display, formatDate, formatPrice, shopClock, weekdayOf } from "./format";
import { useLanguage } from "./LanguageProvider";
import { type BoxSize, boxSizes, useOrder } from "./OrderProvider";
import { donutImage, donuts } from "./products";
import { MessageReady, prepareMessage } from "./SendMessage";
import { useNow } from "./useNow";

const grids: Record<BoxSize, string> = {
  6: "grid-cols-3 gap-[2.5%] p-[4%]",
  12: "grid-cols-4 gap-[2%] p-[3.5%]",
  24: "grid-cols-6 gap-[1.2%] p-[3%]",
};

export function BoxBuilder() {
  const { language } = useLanguage();
  const fr = language === "fr";
  const { add, chooseSize, clear, picks, removeAt, size, surprise } = useOrder();
  const now = useNow();
  const boxRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [ready, setReady] = useState<{ message: string; isCopied: boolean } | null>(null);

  const missing = size - picks.length;
  const isClosedDay = showHours && date !== "" && !business.hours.week[weekdayOf(date)];
  const tomorrow = now ? shopClock(new Date(now.getTime() + 86_400_000)).iso : undefined;
  const lines = donuts
    .map((donut) => ({ name: donut.name[language], count: picks.filter((id) => id === donut.id).length }))
    .filter(({ count }) => count > 0);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (missing > 0 || isClosedDay) return;
    const message = [
      fr ? `Bonjour ! J’aimerais commander une boîte de ${size}.` : `Hi! I’d like to order a box of ${size}.`,
      "",
      ...lines.map((line) => `${line.count} × ${line.name}`),
      "",
      `${fr ? "Retrait" : "Pickup"} : ${formatDate(date, language)}`,
      `${fr ? "Nom" : "Name"} : ${name}`,
    ].join("\n");
    const isCopied = await prepareMessage(fr ? `Commande, boîte de ${size}` : `Order, box of ${size}`, message);
    setReady({ message, isCopied });
    boxRef.current?.scrollIntoView({ block: "start" });
  };

  return (
    <section id="boite" className="scroll-mt-16 overflow-hidden bg-pb-sky py-[clamp(72px,8vw,130px)] text-pb-ink">
      <div className="px-5 lg:px-10">
        <h2 className="pb-title max-w-[12ch] leading-[1.14] text-pb-deep">{display(fr ? "Compose ta boîte" : "Fill your box")}</h2>

        <div className="mt-8 grid gap-12 lg:mt-4 lg:grid-cols-[1.25fr_1fr] lg:gap-[5vw]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div ref={boxRef} className="pb-box scroll-mt-24" data-closed={ready ? "" : undefined}>
              <div className="pb-box-tray">
              <div className={`pb-box-base grid ${grids[size]}`}>
                {Array.from({ length: size }, (_, index) => {
                  const id = picks[index];
                  const donut = donuts.find((item) => item.id === id);
                  return donut ? (
                    <button
                      key={`${index}-${id}`}
                      type="button"
                      className="pb-slot cursor-pointer"
                      aria-label={fr ? `Retirer ${donut.name.fr}` : `Remove ${donut.name.en}`}
                      onClick={() => { setReady(null); removeAt(index); }}
                    >
                      <Image src={donutImage(donut.id)} alt="" width={240} height={240} className="pb-drop size-full" />
                    </button>
                  ) : <span key={index} className="pb-slot" />;
                })}
              </div>
              <div className="pb-box-lid" aria-hidden="true">
                <div className="pb-box-lid-inside font-heading">
                  <span>{display("Chaque jour un petit bleu,")}<br />{display("un grand sourire.")}</span>
                </div>
                <div className="pb-box-lid-outside font-heading">
                  <span>{display("Le petit")}<br />{display("bleu")}</span>
                </div>
              </div>
              </div>
            </div>
          </div>

          <div className="lg:pt-6">
            {ready ? (
              <MessageReady {...ready} onEdit={() => setReady(null)} />
            ) : (
              <form onSubmit={submit}>
                <fieldset>
                  <legend className="mb-3 text-[18px] font-bold">{fr ? "Combien de donuts ?" : "How many donuts?"}</legend>
                  <div className="grid grid-cols-3 gap-2.5">
                    {boxSizes.map((option) => (
                      <label key={option} className="flex cursor-pointer flex-col items-center rounded-2xl bg-white px-2 py-4 transition-colors has-checked:bg-pb-deep has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-pb-deep">
                        <input type="radio" name="size" className="sr-only" checked={size === option} onChange={() => chooseSize(option)} />
                        <span className="font-heading text-[clamp(36px,3.6vw,54px)] leading-none">{option}</span>
                        {showPrices ? <span className="mt-1.5 text-[18px] font-bold">{formatPrice(business.prices.boxes[option], language)}</span> : null}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-4">
                  <p aria-live="polite" className="text-[18px] font-bold">
                    {missing === 0
                      ? fr ? "Boîte pleine, bravo." : "Your box is full."
                      : fr ? `Encore ${missing} ${missing > 1 ? "places" : "place"} à remplir` : `${missing} ${missing > 1 ? "spots" : "spot"} left to fill`}
                  </p>
                  <button type="button" className="h-11 cursor-pointer text-[17px] font-bold text-pb-deep underline underline-offset-4" onClick={missing === 0 ? clear : surprise}>
                    {missing === 0 ? (fr ? "Vider la boîte" : "Empty the box") : (fr ? "Surprends-moi" : "Surprise me")}
                  </button>
                </div>
                <ul className="mt-2 grid grid-cols-5 gap-x-1 gap-y-3">
                  {donuts.map((donut) => (
                    <li key={donut.id}>
                      <button
                        type="button"
                        disabled={picks.length >= 24}
                        aria-label={fr ? `Ajouter ${donut.name.fr}` : `Add ${donut.name.en}`}
                        className="group w-full cursor-pointer text-center disabled:cursor-not-allowed disabled:opacity-40"
                        onClick={() => add(donut.id)}
                      >
                        <Image src={donutImage(donut.id)} alt="" width={120} height={120} className="mx-auto h-auto w-[88%] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 group-active:scale-90" />
                        <span className="block text-[15px] leading-tight">{donut.name[language]}</span>
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <label className="text-[17px] font-bold">
                    {fr ? "Ton nom" : "Your name"}
                    <input required autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} className="pb-field mt-2" />
                  </label>
                  <label className="text-[17px] font-bold">
                    {fr ? "Jour de retrait" : "Pickup day"}
                    <input required type="date" min={tomorrow} value={date} onChange={(event) => setDate(event.target.value)} aria-describedby={isClosedDay ? "jour-ferme" : undefined} className="pb-field mt-2" />
                  </label>
                </div>
                {isClosedDay ? (
                  <p id="jour-ferme" role="alert" className="mt-3 text-[17px] font-bold text-[#A3262E]">
                    {fr ? "On est fermés ce jour-là. Choisis un autre jour." : "We’re closed that day. Pick another one."}
                  </p>
                ) : null}

                <button type="submit" disabled={missing > 0} className="pb-button mt-7 h-16 w-full px-6 text-[20px]">
                  {missing > 0
                    ? fr ? `Ajoute encore ${missing} donut${missing > 1 ? "s" : ""}` : `Add ${missing} more donut${missing > 1 ? "s" : ""}`
                    : `${fr ? "Commander ma boîte" : "Order my box"}${showPrices ? `, ${formatPrice(business.prices.boxes[size], language)}` : ""}`}
                </button>
                <p className="mt-3 text-[16px] leading-[1.45]">
                  {fr ? "Rien n’est débité ici : on te confirme la commande par message." : "Nothing is charged here: we confirm your order by message."}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
