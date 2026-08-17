"use client";

/* ============================================================
   Hero — now sits right after the intro.
   · Full-screen image, slow Ken Burns settle when it enters
   · Headline lines slide out of a mask, staggered
   · Image drifts slower than the page on scroll (parallax)
   · Solid white booking widget, bottom center (desktop)
   All entrance animations fire when the hero scrolls into
   view (not on page load, since the intro comes first).
   ============================================================ */

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { siteImages } from "@/lib/data/rooms";
import { MaskedLines } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { BookingBar } from "./booking-bar";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // 0 → 1 as the hero scrolls out of view
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] overflow-hidden bg-dark">
      {/* --- Image layer: parallax drift + Ken Burns settle --- */}
      <motion.div
        style={reduce ? undefined : { y: imageY }}
        className="absolute inset-0"
      >
        <motion.div
          initial={reduce ? false : { scale: 1.18 }}
          whileInView={{ scale: 1.05 }}
          viewport={{ once: true }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={siteImages.hero}
            alt="A still mountain lake at dusk beneath the peaks"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        {/* Scrim: keeps white text readable over any photo */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/75" />
      </motion.div>

      {/* --- Content: vertically centered, left --- */}
      <motion.div
        style={reduce ? undefined : { opacity: fade }}
        className="relative z-10 flex h-full flex-col justify-center"
      >
        <div className="container pb-24 md:pb-32">
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.8 }}
            className="eyebrow"
          >
          </motion.p>

          <h1 className="mt-6 font-serif text-display-xl text-white">
            <MaskedLines
              delay={0.25}
              lines={["The lake out front.", "The Annapurnas behind."]}
            />
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-md text-lg leading-relaxed text-white/80"
          >
            A small resort on the quiet side of Phewa Lake. Nine rooms, one
            garden villa, and nothing pressing to do.
          </motion.p>

          {/* Mobile CTA (desktop gets the booking widget instead) */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.75, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex gap-4 md:hidden"
          >
            <Button href="/booking" variant="light">
              Book your stay
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* --- Booking widget: solid card, bottom center (desktop) --- */}
      <div className="absolute inset-x-0 bottom-10 z-20 hidden justify-center md:flex">
        <BookingBar />
      </div>
    </section>
  );
}