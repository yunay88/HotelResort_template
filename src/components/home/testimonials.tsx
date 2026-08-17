"use client";

/* ============================================================
   Testimonials — dark band, one large serif quote at a time,
   centered. Auto-advances every 7s; arrows for manual control.
   ============================================================ */

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";

const quotes = [
  {
    text: "We came for two nights and stayed five. Breakfast by the water alone is worth the trip.",
    name: "Mira & Dan",
    origin: "London",
  },
  {
    text: "The quietest place we found in Nepal. You hear birds, water, and not much else.",
    name: "Anika S.",
    origin: "Berlin",
  },
  {
    text: "Sunrise from the suite terrace, the whole range turning pink. I did not open my laptop once.",
    name: "Rajesh T.",
    origin: "Mumbai",
  },
];

export function Testimonials() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % quotes.length),
      7000
    );
    return () => clearInterval(id);
  }, []);

  const quote = quotes[index];

  return (
    <section className="bg-dark py-section text-dark-foreground">
      <div className="container flex flex-col items-center text-center">
        <Reveal>
          <div className="flex flex-col items-center gap-4">
            <p className="eyebrow">Guest Book</p>
            <span className="flex items-center gap-1 text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </span>
          </div>
        </Reveal>

        <div className="mt-10 flex min-h-[14rem] items-start justify-center md:min-h-[12rem]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mx-auto max-w-3xl font-serif text-display-md leading-snug">
                &ldquo;{quote.text}&rdquo;
              </p>
              <footer className="mt-6 text-sm uppercase tracking-[0.22em] text-dark-foreground/60">
                {quote.name} · {quote.origin}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            aria-label="Previous quote"
            onClick={() =>
              setIndex((i) => (i - 1 + quotes.length) % quotes.length)
            }
            className="flex h-11 w-11 items-center justify-center border border-dark-foreground/25 transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <span className="text-xs tracking-[0.22em] text-dark-foreground/50">
            0{index + 1} / 0{quotes.length}
          </span>
          <button
            aria-label="Next quote"
            onClick={() => setIndex((i) => (i + 1) % quotes.length)}
            className="flex h-11 w-11 items-center justify-center border border-dark-foreground/25 transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </section>
  );
}