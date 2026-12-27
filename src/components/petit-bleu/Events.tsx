"use client";

import Image from "next/image";
import { type FormEvent, useState } from "react";

import { DateField } from "./DateField";
import { formatDate, shopClock } from "./format";
import { useLanguage } from "./LanguageProvider";
import { MessageReady, prepareMessage } from "./SendMessage";
import { Title } from "./Title";
import { useNow } from "./useNow";

const occasions = {
  fr: ["Mariage", "Anniversaire", "Bureau", "Lancement", "Autre"],
  en: ["Wedding", "Birthday", "Office", "Launch", "Other"],
} as const;

export function Events() {
  const { language } = useLanguage();
  const fr = language === "fr";
  const now = useNow();
  const [date, setDate] = useState("");
  const [ready, setReady] = useState<{ message: string; isCopied: boolean } | null>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (key: string) => String(data.get(key) ?? "").trim();
    const message = [
      fr ? "Bonjour ! J’aimerais des donuts pour un événement." : "Hi! I’d like donuts for an event.",
      "",
      `${fr ? "Occasion" : "Occasion"} : ${field("occasion")}`,
      `Date : ${formatDate(date, language)}`,
      `${fr ? "Invités" : "Guests"} : ${field("guests")}`,
      `${fr ? "Nom" : "Name"} : ${field("name")}`,
      ...(field("details") ? ["", field("details")] : []),
    ].join("\n");
    const isCopied = await prepareMessage(fr ? "Donuts pour un événement" : "Donuts for an event", message);
    setReady({ message, isCopied });
  };

  return (
    <section id="evenements" className="relative scroll-mt-16 bg-white lg:min-h-[860px]">
      <div className="relative h-[74vw] lg:absolute lg:inset-0 lg:h-auto">
        <Image
          src="/petit-bleu/evenements.webp"
          alt={fr ? "Boîtes Le Petit Bleu sur une table en bois, une ouverte sur six donuts" : "Le Petit Bleu boxes on a wooden table, one open with six donuts"}
          fill
          sizes="100vw"
          className="object-cover object-[78%_60%] lg:object-[100%_70%]"
        />
      </div>
      <div className="relative lg:flex lg:min-h-[860px] lg:items-center lg:px-[max(56px,calc(50vw-660px))] lg:py-28">
        <div className="bg-white px-5 py-14 text-pb-ink lg:w-[min(600px,46vw)] lg:rounded-[32px] lg:p-14">
          <Title className="pb-title-small text-pb-deep" first={fr ? "Des donuts" : "Donuts"} second={fr ? "pour les grands jours" : "for the big days"} />
          {ready ? (
            <div className="mt-8"><MessageReady {...ready} onEdit={() => setReady(null)} /></div>
          ) : (
            <>
              <p className="mt-5 text-[17px] leading-[1.5]">
                {fr
                  ? "Des boîtes sur mesure pour les grands jours, ou pour un mardi au bureau qui mérite mieux. Dis-nous l’essentiel, on te répond avec un prix."
                  : "Custom boxes for big days, or for a Tuesday at the office that deserves better. Tell us the basics and we’ll reply with a price."}
              </p>
              <form onSubmit={submit} className="mt-7 grid gap-4 sm:grid-cols-2">
                <label className="text-[16px]">
                  {fr ? "Occasion" : "Occasion"}
                  <select name="occasion" className="pb-field mt-2">
                    {occasions[language].map((occasion) => <option key={occasion}>{occasion}</option>)}
                  </select>
                </label>
                <label className="text-[16px]">
                  {fr ? "Nombre d’invités" : "Number of guests"}
                  <input required name="guests" type="number" min={1} inputMode="numeric" className="pb-field mt-2" />
                </label>
                <DateField label="Date" value={date} min={now ? shopClock(now).iso : undefined} onChange={setDate} />
                <label className="text-[16px]">
                  {fr ? "Ton nom" : "Your name"}
                  <input required name="name" autoComplete="name" className="pb-field mt-2" />
                </label>
                <label className="text-[16px] sm:col-span-2">
                  {fr ? "Une envie, une allergie ? (facultatif)" : "Any wishes or allergies? (optional)"}
                  <textarea name="details" rows={2} className="pb-field mt-2 h-auto py-3" />
                </label>
                <button type="submit" className="pb-button mt-2 h-12 px-6 text-[16px] sm:col-span-2 sm:justify-self-start">
                  {fr ? "Demander un prix" : "Ask for a price"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
