"use client";

import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from "react";

import { type DonutId, donuts } from "./products";

export const boxSizes = [6, 12, 24] as const;
export type BoxSize = (typeof boxSizes)[number];

type OrderValue = {
  size: BoxSize;
  /** Une entrée par donut, dans l'ordre d'ajout : c'est l'ordre des places dans la boîte. */
  picks: readonly DonutId[];
  add: (id: DonutId) => void;
  remove: (id: DonutId) => void;
  removeAt: (index: number) => void;
  chooseSize: (size: BoxSize) => void;
  surprise: () => void;
  clear: () => void;
};

const OrderContext = createContext<OrderValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [{ size, picks }, setBox] = useState<{ size: BoxSize; picks: DonutId[] }>({ size: 6, picks: [] });

  /** Le 7e donut fait passer à la boîte de 12, le 13e à celle de 24. */
  const add = useCallback((id: DonutId) => setBox((box) => {
    const next = [...box.picks, id];
    const fitting = boxSizes.find((option) => option >= Math.max(next.length, box.size));
    return fitting ? { size: fitting, picks: next } : box;
  }), []);

  const removeAt = useCallback((index: number) => setBox((box) => ({
    ...box, picks: box.picks.filter((_, position) => position !== index),
  })), []);

  const remove = useCallback((id: DonutId) => setBox((box) => {
    const index = box.picks.lastIndexOf(id);
    return index < 0 ? box : { ...box, picks: box.picks.filter((_, position) => position !== index) };
  }), []);

  const chooseSize = useCallback((next: BoxSize) => setBox((box) => ({
    size: next, picks: box.picks.slice(0, next),
  })), []);

  const surprise = useCallback(() => setBox((box) => {
    const next = [...box.picks];
    while (next.length < box.size) {
      const fewest = Math.min(...donuts.map(({ id }) => next.filter((pick) => pick === id).length));
      const pool = donuts.filter(({ id }) => next.filter((pick) => pick === id).length === fewest);
      next.push(pool[Math.floor(Math.random() * pool.length)].id);
    }
    return { ...box, picks: next };
  }), []);

  const clear = useCallback(() => setBox((box) => ({ ...box, picks: [] })), []);

  const value = useMemo(
    () => ({ size, picks, add, remove, removeAt, chooseSize, surprise, clear }),
    [size, picks, add, remove, removeAt, chooseSize, surprise, clear],
  );
  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrder must be used inside OrderProvider");
  return context;
}
