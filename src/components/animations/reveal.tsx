"use client";

/* ============================================================
   Reveal — the site's standard scroll-in animation.
   Fades and lifts content when it enters the viewport.
   Runs once, respects reduced motion.
   ============================================================ */

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
};

export function Reveal({ children, delay = 0, y = 40, className }: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================
   MaskedLines — headline lines that slide up out of a mask,
   one after another.
   The in-view detection sits on the OUTER wrapper (never
   clipped), and the hidden/visible state propagates down to
   the clipped lines. Putting whileInView directly on the
   clipped lines breaks: a fully-masked element is never
   "in view", so the heading would never appear.
   ============================================================ */

type MaskedLinesProps = {
  lines: string[];
  className?: string;
  delay?: number;
};

export function MaskedLines({ lines, className, delay = 0 }: MaskedLinesProps) {
  const reduce = useReducedMotion();

  return (
    <motion.span
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true }}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className="block"
            variants={{
              hidden: { y: "110%" },
              visible: {
                y: 0,
                transition: {
                  delay: delay + i * 0.12,
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}