"use client";

/* ============================================================
   Policies — small accordion for check-in times, cancellation
   and house rules. Smooth height animation, one open at a time.
   ============================================================ */

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const policies = [
  {
    title: "Check-in & check-out",
    body: "Check-in from 2:00 pm, check-out by 11:00 am. Early arrival or late departure is usually possible in quiet months. Ask us a day ahead.",
  },
  {
    title: "Cancellation",
    body: "Free cancellation until 7 days before arrival. Inside 7 days we charge the first night. No-shows are charged one night.",
  },
  {
    title: "Children & pets",
    body: "Children are welcome in every room. Cots are free, extra beds available in the suite and villa. We cannot take pets at the moment.",
  },
  {
    title: "Getting here",
    body: "We are 15 minutes from Pokhara airport, 5 minutes from central Lakeside. Airport pickup is included for stays of 2 nights or more.",
  },
];

export function Policies() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mt-6 divide-y divide-border border-y border-border">
      {policies.map((p, i) => {
        const isOpen = open === i;
        return (
          <div key={p.title}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="font-medium">{p.title}</span>
              <Plus
                className={cn(
                  "h-4 w-4 shrink-0 text-accent transition-transform duration-300 ease-smooth",
                  isOpen && "rotate-45"
                )}
                strokeWidth={2}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 text-sm leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}