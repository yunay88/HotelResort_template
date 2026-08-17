"use client";

/* ============================================================
   Experiences — the pinned scroll-storytelling section.
   Desktop: pins while you scroll through four experiences.
   All images stay mounted (opacity swap only) so switching
   is instant. Clean layout: headline + description, left.
   Mobile: simple stacked version, no pinning.
   ============================================================ */

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { Reveal } from "@/components/animations/reveal";
import { siteImages } from "@/lib/data/rooms";

const experiences = [
  {
    title: "The Pool",
    text: "An infinity edge that hands the water straight to the lake. Open sunrise to late evening, heated in winter.",
    image: siteImages.pool,
    alt: "Infinity pool at the edge of the lake",
  },
  {
    title: "The Spa",
    text: "Stone rooms, warm oil, and therapists trained in the old Himalayan way. Book the last slot and walk out under stars.",
    image: siteImages.spa,
    alt: "Candlelit spa treatment room",
  },
  {
    title: "The Table",
    text: "One kitchen, short menu, long dinners. Lake fish, garden vegetables, and bread baked at four in the morning.",
    image: siteImages.dining,
    alt: "A plated dinner at the resort restaurant",
  },
  {
    title: "The Mountains",
    text: "Sunrise at Sarangkot, a boat to the far shore, or a guided day walk into the foothills. We arrange it all from the front desk.",
    image: siteImages.mountains,
    alt: "The Annapurna range at dawn",
  },
];

export function Experiences() {
  return (
    <section id="experiences">
      <PinnedDesktop />
      <StackedMobile />
    </section>
  );
}

/* ---------- Desktop: pinned, scroll-driven ---------- */

function PinnedDesktop() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(
      experiences.length - 1,
      Math.floor(v * experiences.length)
    );
    setIndex(i);
  });

  const active = experiences[index];

  return (
    <div
      ref={ref}
      className="hidden lg:block"
      style={{ height: `${experiences.length * 80}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-dark text-white">
        {/* All images stay mounted; only opacity changes.
            Instant switching, no reload flash. */}
        {experiences.map((exp, i) => (
          <motion.div
            key={exp.title}
            initial={false}
            animate={{
              opacity: i === index ? 1 : 0,
              scale: reduce ? 1 : i === index ? 1 : 1.05,
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={exp.image}
              alt={exp.alt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/30" />

        {/* Content: clean, left-aligned only */}
        <div className="container relative z-10 flex h-full flex-col justify-end pb-16">
          <p className="eyebrow">Experiences</p>
          <div className="mt-4 max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="font-serif text-display-lg">{active.title}</h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-white/75">
                  {active.text}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Mobile: simple stacked cards ---------- */

function StackedMobile() {
  return (
    <div className="bg-dark py-section text-white lg:hidden">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Experiences</p>
        </Reveal>
        <div className="mt-10 space-y-14">
          {experiences.map((exp, i) => (
            <Reveal key={exp.title} delay={i * 0.05}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={exp.image}
                  alt={exp.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-5 font-serif text-3xl">{exp.title}</h3>
              <p className="mt-3 leading-relaxed text-white/70">{exp.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}