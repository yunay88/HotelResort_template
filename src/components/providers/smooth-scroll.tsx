"use client";

/* ============================================================
   Smooth scrolling foundation (Lenis + GSAP ScrollTrigger).
   This is what gives the whole site its "buttery" feel and
   keeps scroll animations perfectly in sync.
   Disabled automatically for users who prefer reduced motion.
   ============================================================ */

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      lerp: 0.08, // lower = smoother / floatier
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    // Keep GSAP's ScrollTrigger in sync with Lenis
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}