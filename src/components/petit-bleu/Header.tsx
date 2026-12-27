"use client";

import { useEffect, useRef, useState } from "react";

import { instagramUrl } from "./business";
import { display } from "./format";
import { type Language, useLanguage } from "./LanguageProvider";

const links = [
  { href: "#donuts", fr: "Donuts", en: "Donuts" },
  { href: "#cafe", fr: "Café", en: "Coffee" },
  { href: "#evenements", fr: "Événements", en: "Events" },
  { href: "#visite", fr: "Nous trouver", en: "Find us" },
] as const;

function LanguageSwitch({ className = "" }: { className?: string }) {
  const { language, setLanguage } = useLanguage();
  const next: Language = language === "fr" ? "en" : "fr";
  return (
    <button
      type="button"
      lang={next}
      className={`h-11 cursor-pointer rounded-full px-3 text-[16px] font-bold underline-offset-4 hover:underline ${className}`}
      onClick={() => setLanguage(next)}
    >
      {next === "en" ? "English" : "Français"}
    </button>
  );
}

export function Header() {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const hero = document.getElementById("accueil");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsPastHero(!entry.isIntersecting),
      { rootMargin: "-72px 0px 0px 0px" },
    );
    observer.observe(hero);
    const updateTop = () => setIsAtTop(window.scrollY < 24);
    updateTop();
    window.addEventListener("scroll", updateTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateTop);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    document.documentElement.classList.add("overflow-hidden");
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.documentElement.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  const isSolid = isPastHero && !isOpen;
  const order = language === "fr" ? "Commander" : "Order";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${isSolid ? "bg-white text-pb-deep" : `text-white ${isAtTop || isOpen ? "" : "bg-pb-blue"}`}`}
      >
        <div className="flex h-[72px] items-center gap-2 px-5 lg:px-10">
          <a
            href="#accueil"
            aria-label={language === "fr" ? "Le Petit Bleu, retour en haut" : "Le Petit Bleu, back to top"}
            className="mr-auto font-heading text-[21px] leading-none whitespace-nowrap sm:text-[23px] lg:text-[28px]"
            onClick={() => setIsOpen(false)}
          >
            {display("Le petit bleu")}
          </a>
          <nav aria-label={language === "fr" ? "Navigation principale" : "Main navigation"} className="hidden lg:block">
            <ul className="flex">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="flex h-11 items-center px-4 text-[17px] font-bold underline-offset-[6px] hover:underline">
                    {link[language]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageSwitch className="hidden lg:block" />
          <a href="#boite" className="pb-button h-11 px-4 text-[16px] max-[359px]:hidden sm:px-5" onClick={() => setIsOpen(false)}>{order}</a>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls="menu-mobile"
            aria-label={isOpen ? (language === "fr" ? "Fermer le menu" : "Close menu") : (language === "fr" ? "Ouvrir le menu" : "Open menu")}
            className="relative -mr-2 size-11 cursor-pointer lg:hidden"
            onClick={() => setIsOpen((open) => !open)}
          >
            <span className={`absolute left-2.5 h-[3px] w-6 rounded-full bg-current transition-transform duration-300 ${isOpen ? "top-[21px] rotate-45" : "top-[16px]"}`} />
            <span className={`absolute left-2.5 h-[3px] w-6 rounded-full bg-current transition-transform duration-300 ${isOpen ? "top-[21px] -rotate-45" : "top-[25px]"}`} />
          </button>
        </div>
      </header>

      <div
        id="menu-mobile"
        inert={!isOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-pb-deep px-5 pt-28 pb-10 text-white transition-[clip-path] duration-500 ease-[cubic-bezier(.7,0,.2,1)] lg:hidden ${isOpen ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]"}`}
      >
        <nav aria-label="Menu">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="block py-2 font-heading text-[clamp(32px,10.6vw,64px)] leading-none" onClick={() => setIsOpen(false)}>
                  {display(link[language])}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-10 flex items-center justify-between text-[18px]">
          <a href={instagramUrl} target="_blank" rel="noreferrer" className="py-2 font-bold underline underline-offset-4">Instagram</a>
          <LanguageSwitch />
        </div>
      </div>
    </>
  );
}
