import { business, type OpeningHours } from "./business";
import type { Language } from "./LanguageProvider";

/** Dazzle a un « e » minuscule parfaitement rond, comme un donut : on le garde dans les capitales. */
export function display(text: string) {
  return text.toUpperCase().replace(/[EÉÈÊË]/g, (letter) => letter.toLowerCase());
}

export function formatPrice(value: number, language: Language) {
  const amount = Number.isInteger(value) ? String(value) : value.toFixed(2);
  return language === "fr" ? `${amount.replace(".", ",")}\u00a0$` : `$${amount}`;
}

export function formatTime(minutes: number, language: Language) {
  const hour = Math.floor(minutes / 60);
  const minute = String(minutes % 60).padStart(2, "0");
  if (language === "fr") {
    return minutes % 60 ? `${hour}\u00a0h\u00a0${minute}` : `${hour}\u00a0h`;
  }
  const suffix = hour >= 12 ? "pm" : "am";
  return `${hour % 12 || 12}${minutes % 60 ? `:${minute}` : ""}\u00a0${suffix}`;
}

export function formatRange(hours: OpeningHours, language: Language) {
  if (!hours) return language === "fr" ? "Fermé" : "Closed";
  return `${formatTime(hours[0], language)} – ${formatTime(hours[1], language)}`;
}

/** Jour, minutes et date ISO à Moncton, peu importe où se trouve le visiteur. */
export function shopClock(date: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: business.timeZone, hourCycle: "h23",
      year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
    }).formatToParts(date).map((part) => [part.type, part.value]),
  );
  const iso = `${parts.year}-${parts.month}-${parts.day}`;
  return { iso, day: weekdayOf(iso), minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}

export const weekdayOf = (iso: string) => new Date(`${iso}T12:00:00Z`).getUTCDay();

const dayNames = {
  fr: ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
} as const;

export const dayName = (day: number, language: Language) => dayNames[language][day];

export function openingStatus(date: Date, language: Language) {
  const { day, minutes } = shopClock(date);
  const today = business.hours.week[day];
  const fr = language === "fr";
  if (today && minutes >= today[0] && minutes < today[1]) {
    const time = formatTime(today[1], language);
    return { open: true, label: fr ? `Ouvert jusqu’à ${time}` : `Open until ${time}` };
  }
  if (today && minutes < today[0]) {
    const time = formatTime(today[0], language);
    return { open: false, label: fr ? `Ouvre aujourd’hui à ${time}` : `Opens today at ${time}` };
  }
  for (let offset = 1; offset <= 7; offset += 1) {
    const next = business.hours.week[(day + offset) % 7];
    if (next) {
      const name = offset === 1 ? (fr ? "demain" : "tomorrow") : dayName((day + offset) % 7, language);
      const time = formatTime(next[0], language);
      return { open: false, label: fr ? `Fermé, ouvre ${name} à ${time}` : `Closed, opens ${name} at ${time}` };
    }
  }
  return { open: false, label: fr ? "Fermé" : "Closed" };
}

export function formatDate(iso: string, language: Language) {
  return new Intl.DateTimeFormat(language === "fr" ? "fr-CA" : "en-CA", {
    weekday: "long", day: "numeric", month: "long", timeZone: "UTC",
  }).format(new Date(`${iso}T12:00:00Z`));
}
