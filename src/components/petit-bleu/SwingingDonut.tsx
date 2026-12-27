"use client";

import Image from "next/image";
import { type PointerEvent as ReactPointerEvent, useEffect, useRef } from "react";

/**
 * Le donut est un vrai pendule : il tombe, se balance, s'amortit, et réagit
 * quand on le frôle, le pousse ou l'attrape. Hors écran, la boucle s'arrête.
 */
export function SwingingDonut({ alt }: { alt: string }) {
  const swingRef = useRef<HTMLSpanElement>(null);
  const state = useRef({ angle: 0, velocity: 0, drop: 0, dropVelocity: 0, dragging: false, pointerX: 0 });

  useEffect(() => {
    const element = swingRef.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pendulum = state.current;
    const startedAt = performance.now();
    pendulum.drop = -1;
    pendulum.angle = 0.1;
    let frame = 0;
    let previous = startedAt;

    const step = (now: number) => {
      let remaining = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      while (remaining > 0) {
        const delta = Math.min(remaining, 1 / 120);
        remaining -= delta;
        const breeze = Math.sin((now - startedAt) / 900) * 0.055;
        if (!pendulum.dragging) {
          pendulum.velocity += (-7.5 * Math.sin(pendulum.angle) - 0.75 * pendulum.velocity + breeze) * delta;
          pendulum.angle += pendulum.velocity * delta;
        }
        pendulum.dropVelocity += (-95 * pendulum.drop - 11 * pendulum.dropVelocity) * delta;
        pendulum.drop += pendulum.dropVelocity * delta;
      }
      element.style.transform = `translate3d(0,${pendulum.drop * 62}%,0) rotate(${pendulum.angle}rad)`;
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      previous = performance.now();
      frame = requestAnimationFrame(step);
    });
    observer.observe(element.closest("section") ?? element);
    element.dataset.ready = "";

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  const angleTo = (event: ReactPointerEvent) => {
    const bounds = swingRef.current?.parentElement?.getBoundingClientRect();
    if (!bounds) return 0;
    const angle = Math.atan2(bounds.left + bounds.width / 2 - event.clientX, event.clientY - bounds.top);
    return Math.max(-0.6, Math.min(0.6, angle));
  };

  return (
    <span className="pb-swing-anchor">
      <span ref={swingRef} className="pb-swing">
        <Image
          src="/petit-bleu/donut-suspendu.webp"
          alt={alt}
          width={1024}
          height={1756}
          preload
          draggable={false}
          sizes="(max-aspect-ratio: 1/1) 84vw, 33vw"
          className="block h-auto w-full max-w-none"
        />
        <span
          className="pb-swing-grab"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            state.current.dragging = true;
          }}
          onPointerMove={(event) => {
            const pendulum = state.current;
            if (pendulum.dragging) {
              const next = angleTo(event);
              pendulum.velocity = (next - pendulum.angle) * 14;
              pendulum.angle = next;
            } else if (event.pointerType === "mouse") {
              const pushed = pendulum.velocity - event.movementX * 0.003;
              pendulum.velocity = Math.max(-0.32, Math.min(0.32, pushed));
            }
          }}
          onPointerUp={() => { state.current.dragging = false; }}
          onPointerCancel={() => { state.current.dragging = false; }}
        />
      </span>
    </span>
  );
}
