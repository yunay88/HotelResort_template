"use client";

/* ============================================================
   ParallaxY — wraps anything and drifts it vertically as you
   scroll, at a speed you choose. Powered by GSAP ScrollTrigger
   (already synced with Lenis in the smooth-scroll provider).

   speed  0.1  = gentle drift (backgrounds)
   speed  0.2+ = noticeable float (accent images)
   negative    = moves the opposite way (depth contrast)
   ============================================================ */

import { ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ParallaxYProps = {
  children: ReactNode;
  speed?: number;
  className?: string;
};

export function ParallaxY({ children, speed = 0.12, className }: ParallaxYProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const shift = speed * 100;
    const tween = gsap.fromTo(
      el,
      { yPercent: -shift },
      {
        yPercent: shift,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}