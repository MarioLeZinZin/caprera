"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Défilement lissé à inertie (façon Circolo / Big Mamma) — la sensation « chic »
 * du scroll. Désactivé si l'utilisateur préfère moins d'animations.
 * Rendu comme composant vide, monté une fois dans le layout.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      anchors: { offset: -64 }, // décale les ancres pour tenir compte du header fixe
    });

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}
