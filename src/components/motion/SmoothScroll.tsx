"use client";

import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";

/**
 * Smooth, eased wheel scrolling (Lenis) on desktops with a mouse or trackpad.
 * Phones, tablets and anyone who prefers less motion keep the browser's own
 * scrolling: on touch screens it is already GPU-driven and smoother than
 * anything JavaScript can do, especially on low-end devices.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const media = window.matchMedia(
      "(pointer: fine) and (hover: hover) and (min-width: 900px) and (prefers-reduced-motion: no-preference)",
    );
    let lenis: Lenis | null = null;
    const sync = () => {
      if (media.matches && !lenis) {
        lenis = new Lenis({ lerp: 0.1, autoRaf: true, anchors: { offset: -80 } });
      } else if (!media.matches && lenis) {
        lenis.destroy();
        lenis = null;
      }
    };
    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
