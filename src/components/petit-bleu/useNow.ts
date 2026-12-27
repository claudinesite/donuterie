"use client";

import { useSyncExternalStore } from "react";

const subscribe = (notify: () => void) => {
  const timer = window.setInterval(notify, 15_000);
  return () => window.clearInterval(timer);
};

/** Heure courante à la minute, `null` côté serveur pour éviter tout écart d'hydratation. */
export function useNow() {
  const minute = useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / 60_000),
    () => null,
  );
  return minute === null ? null : new Date(minute * 60_000);
}
