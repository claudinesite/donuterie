"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "./motion";

/** Le glaçage de la section du dessus coule sur la suivante, et s'allonge avec le défilement. */
export function Drip({ className }: { className: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo("[data-drip]", { scaleY: 0.3 }, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "top 25%", scrub: 0.6 },
      });
    });
    return () => media.revert();
  }, { scope: ref });

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none relative z-10 h-0 ${className}`}>
      <svg data-drip viewBox="0 0 1440 170" preserveAspectRatio="xMidYMin slice" className="absolute inset-x-0 -top-px h-[clamp(110px,12vw,190px)] w-full origin-top will-change-transform">
        <path
          fill="currentColor"
          d="M0 0H1440V52C1424 52 1418 66 1412 82C1404 104 1378 104 1370 82C1363 62 1352 46 1330 46C1304 46 1300 74 1296 108C1291 150 1249 150 1244 108C1240 70 1232 40 1204 40C1174 40 1170 58 1160 72C1148 89 1124 87 1115 70C1105 50 1092 38 1066 38C1036 38 1034 70 1030 98C1024 134 986 134 981 98C977 68 970 44 942 44C914 44 908 60 896 66C880 74 862 68 852 56C842 44 830 38 812 38C784 38 781 82 777 122C771 171 727 171 722 122C718 82 712 42 682 42C654 42 650 64 640 78C628 95 602 93 593 74C585 56 574 40 550 40C520 40 519 66 514 92C508 124 471 123 466 92C462 66 452 42 426 42C398 42 393 54 380 62C364 72 344 66 334 54C324 42 312 38 294 38C264 38 262 76 258 112C252 154 210 154 205 112C201 74 194 42 166 42C138 42 134 62 124 76C112 92 88 90 79 72C71 54 62 44 42 44C22 44 12 52 0 52Z"
        />
        <g fill="none" stroke="#fff" strokeLinecap="round" strokeOpacity=".5" strokeWidth="7">
          <path d="M1256 84v26M989 78v20M735 88v36M474 72v20M217 84v28" />
        </g>
      </svg>
    </div>
  );
}
