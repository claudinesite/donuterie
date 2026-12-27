"use client";

import { useEffect, useId, useRef, useState } from "react";

import { dayName, formatDate, weekdayOf } from "./format";
import { useLanguage } from "./LanguageProvider";

const pad = (value: number) => String(value).padStart(2, "0");
const toText = (iso: string) => iso.split("-").reverse().join("/");

function toIso(text: string) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text);
  if (!match) return "";
  const iso = `${match[3]}-${match[2]}-${match[1]}`;
  const date = new Date(`${iso}T12:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(iso) ? iso : "";
}

type DateFieldProps = {
  label: string;
  value: string;
  min?: string;
  isClosed?: (iso: string) => boolean;
  onChange: (iso: string) => void;
};

/** Date en jj/mm/aaaa et calendrier en français, quelle que soit la langue du navigateur. */
export function DateField({ label, value, min, isClosed, onChange }: DateFieldProps) {
  const { language } = useLanguage();
  const fr = language === "fr";
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState(value ? toText(value) : "");
  const [isOpen, setIsOpen] = useState(false);
  const [month, setMonth] = useState("");

  const isTooEarly = value !== "" && min !== undefined && value < min;
  const closed = value !== "" && Boolean(isClosed?.(value));
  const problem = text !== "" && !value
    ? fr ? "Écris la date en jj/mm/aaaa." : "Write the date as dd/mm/yyyy."
    : isTooEarly
      ? fr ? "Cette date est trop proche ou déjà passée." : "That date is too soon or already past."
      : closed
        ? fr ? "On est fermés ce jour-là. Choisis un autre jour." : "We’re closed that day. Pick another one."
        : "";
  const isTyping = text !== "" && text.length < 10;

  useEffect(() => { inputRef.current?.setCustomValidity(problem); }, [problem]);

  useEffect(() => {
    if (!isOpen) return;
    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      inputRef.current?.focus();
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  const type = (raw: string) => {
    const isErasing = raw.length < text.length;
    const digits = raw.replace(/\D/g, "").slice(0, 8);
    const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean);
    const separator = !isErasing && (digits.length === 2 || digits.length === 4) ? "/" : "";
    const next = parts.join("/") + separator;
    setText(next);
    onChange(toIso(next));
  };

  const [year, monthIndex] = (month || "2027-01").split("-").map(Number);
  const offset = (weekdayOf(`${year}-${pad(monthIndex)}-01`) + 6) % 7;
  const length = new Date(Date.UTC(year, monthIndex, 0)).getUTCDate();
  const move = (step: number) => {
    const next = new Date(Date.UTC(year, monthIndex - 1 + step, 1));
    setMonth(`${next.getUTCFullYear()}-${pad(next.getUTCMonth() + 1)}`);
  };
  const monthLabel = new Intl.DateTimeFormat(fr ? "fr-CA" : "en-CA", { month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(Date.UTC(year, monthIndex - 1, 1)));

  return (
    <div ref={rootRef} className="relative min-w-0 text-[17px]">
      <label htmlFor={id}>{label}</label>
      <div className="relative mt-2">
        <input
          ref={inputRef}
          id={id}
          required
          inputMode="numeric"
          autoComplete="off"
          placeholder={fr ? "jj/mm/aaaa" : "dd/mm/yyyy"}
          value={text}
          aria-describedby={`${id}-info`}
          className="pb-field pr-14"
          onChange={(event) => type(event.target.value)}
        />
        <button
          type="button"
          aria-expanded={isOpen}
          aria-label={fr ? "Ouvrir le calendrier" : "Open the calendar"}
          className="absolute top-1.5 right-1.5 flex size-11 cursor-pointer items-center justify-center rounded-lg text-pb-deep hover:bg-pb-sky"
          onClick={() => {
            setMonth((value || min || new Date().toISOString()).slice(0, 7));
            setIsOpen((open) => !open);
          }}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.7]"><rect x="3.5" y="5" width="17" height="15.5" rx="3" /><path d="M3.5 10h17M8 3v4M16 3v4" strokeLinecap="round" /></svg>
        </button>
      </div>
      <p id={`${id}-info`} aria-live="polite" className={`mt-1.5 text-[16px] leading-snug ${problem && !isTyping ? "text-[#A3262E]" : ""}`}>
        {problem ? (isTyping ? "" : problem) : value ? formatDate(value, language) : ""}
      </p>

      {isOpen ? (
        <div role="group" aria-label={monthLabel} className="absolute top-[88px] right-0 z-20 w-[308px] rounded-2xl bg-white p-3 text-pb-ink shadow-[0_14px_44px_rgba(5,46,53,.28)]">
          <div className="flex items-center justify-between">
            <button type="button" disabled={min !== undefined && month <= min.slice(0, 7)} aria-label={fr ? "Mois précédent" : "Previous month"} className="size-10 cursor-pointer rounded-lg text-[22px] leading-none hover:bg-pb-sky disabled:cursor-default disabled:opacity-30" onClick={() => move(-1)}>‹</button>
            <p aria-live="polite" className="text-[18px]">{monthLabel}</p>
            <button type="button" aria-label={fr ? "Mois suivant" : "Next month"} className="size-10 cursor-pointer rounded-lg text-[22px] leading-none hover:bg-pb-sky" onClick={() => move(1)}>›</button>
          </div>
          <div className="mt-1 grid grid-cols-7 text-center">
            {[1, 2, 3, 4, 5, 6, 0].map((day) => (
              <span key={day} aria-hidden="true" className="py-1.5 text-[14px]">{dayName(day, language).slice(0, 3)}</span>
            ))}
            {Array.from({ length: offset }, (_, index) => <span key={`vide-${index}`} />)}
            {Array.from({ length }, (_, index) => {
              const iso = `${month}-${pad(index + 1)}`;
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={(min !== undefined && iso < min) || Boolean(isClosed?.(iso))}
                  aria-label={formatDate(iso, language)}
                  aria-pressed={iso === value}
                  className="h-10 cursor-pointer rounded-lg text-[17px] hover:bg-pb-sky disabled:cursor-default disabled:text-pb-ink/35 disabled:hover:bg-transparent aria-pressed:bg-pb-deep aria-pressed:text-white"
                  onClick={() => {
                    setText(toText(iso));
                    onChange(iso);
                    setIsOpen(false);
                    inputRef.current?.focus();
                  }}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
