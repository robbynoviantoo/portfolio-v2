"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";

type LenisWindow = Window & {
  __portfolioLenis?: Lenis;
};

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.05,
      lerp: 0.09,
      smoothWheel: true,
      autoResize: true,
    });
    (window as LenisWindow).__portfolioLenis = lenis;

    return () => {
      delete (window as LenisWindow).__portfolioLenis;
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const lenis = (window as LenisWindow).__portfolioLenis;

    window.requestAnimationFrame(() => {
      lenis?.resize();
    });

    if (!window.location.hash) {
      return;
    }

    const timeout = window.setTimeout(() => {
      const target = document.querySelector(window.location.hash);

      if (target instanceof HTMLElement) {
        lenis?.scrollTo(target, {
          offset: -92,
          duration: 1,
        });
      }
    }, 80);

    return () => window.clearTimeout(timeout);
  }, [pathname]);

  return children;
}
