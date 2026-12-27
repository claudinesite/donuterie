"use client";

import { useEffect, useRef, useState } from "react";

import { instagramUrl } from "./business";
import { type Language, useLanguage } from "./LanguageProvider";
import { useOrder } from "./OrderProvider";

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
      className={`h-11 cursor-pointer rounded-full px-3 text-[16px] underline-offset-4 hover:underline ${className}`}
      onClick={() => setLanguage(next)}
    >
      {next === "en" ? "English" : "Français"}
    </button>
  );
}

export function Header() {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const { picks, size } = useOrder();
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  /**
   * Fond opaque dès le premier pixel de défilement, posé directement et sans fondu :
   * aucun titre ne peut passer à travers l'en-tête, même en défilant très vite.
   */
  useEffect(() => {
    const header = headerRef.current;
    const hero = document.getElementById("accueil");
    if (!header || !hero) return;
    const updateTone = () => {
      const isPastHero = hero.getBoundingClientRect().bottom <= header.offsetHeight;
      header.dataset.tone = isPastHero ? "white" : header.getBoundingClientRect().top <= 0 && window.scrollY > (header.previousElementSibling?.clientHeight ?? 0) ? "blue" : "clear";
    };
    updateTone();
    window.addEventListener("scroll", updateTone, { passive: true });
    window.addEventListener("resize", updateTone);
    return () => {
      window.removeEventListener("scroll", updateTone);
      window.removeEventListener("resize", updateTone);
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

  const order = picks.length > 0
    ? `${language === "fr" ? "Ma boîte" : "My box"} ${picks.length}/${size}`
    : language === "fr" ? "Commander" : "Order";

  return (
    <>
      <header ref={headerRef} data-tone="clear" data-open={isOpen ? "" : undefined} className="pb-header sticky top-0 z-50 -mb-[72px]">
        <div className="pb-wrap flex h-[72px] items-center gap-2">
          <a
            href="#accueil"
            aria-label={language === "fr" ? "Le Petit Bleu, retour en haut" : "Le Petit Bleu, back to top"}
            className="mr-auto pb-hand text-[27px] leading-none whitespace-nowrap lg:text-[34px]"
            onClick={() => setIsOpen(false)}
          >
            Le petit bleu
          </a>
          <nav aria-label={language === "fr" ? "Navigation principale" : "Main navigation"} className="hidden lg:block">
            <ul className="flex">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="flex h-11 items-center px-4 text-[17px] underline-offset-[6px] hover:underline">
                    {link[language]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageSwitch className="hidden lg:block" />
          <a id="ma-boite" href="#boite" aria-live="polite" className="pb-button h-11 px-4 text-[16px] sm:px-5" onClick={() => setIsOpen(false)}>{order}</a>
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
                <a href={link.href} className="block pb-display py-1.5 text-[clamp(48px,15vw,84px)] leading-[1.12]" onClick={() => setIsOpen(false)}>
                  {link[language]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-10 flex items-center justify-between text-[18px]">
          <a href={instagramUrl} target="_blank" rel="noreferrer" className="py-2 underline underline-offset-4">Instagram</a>
          <LanguageSwitch />
        </div>
      </div>
    </>
  );
}
