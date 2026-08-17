"use client";

/* ============================================================
   GalleryGrid — structured editorial grid + lightbox.
   No random masonry: photos follow a deliberate repeating
   rhythm, and every row lines up.

   The repeating 7-slot pattern (desktop):
   row 1:  [ wide feature 8-col ][ tall 4-col ]
   row 2:  [ 4-col ][ 4-col ][ 4-col ]
   row 3:  [ tall 4-col ][ wide feature 8-col ]
   Aspect ratios are chosen so each row's heights match.

   Lightbox: arrows, keyboard (← → Esc), caption + counter.
   ============================================================ */

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

const img = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=65`;

type Item = {
  src: string;
  alt: string;
  cat: "rooms" | "water" | "wellness" | "around";
};

const items: Item[] = [
  { src: img("photo-1571896349842-33c89424de2d"), alt: "The pool at dusk", cat: "water" },
  { src: img("photo-1590490360182-c33d57733427"), alt: "Lake View Deluxe in morning light", cat: "rooms" },
  { src: img("photo-1506905925346-21bda4d32df4"), alt: "The Annapurna range at dawn", cat: "around" },
  { src: img("photo-1414235077428-338989a2e8c0"), alt: "Dinner at the restaurant", cat: "around" },
  { src: img("photo-1551882547-ff40c63fe5fa"), alt: "Morning swim", cat: "water" },
  { src: img("photo-1611892440504-42a792e24d32"), alt: "Himalayan Suite", cat: "rooms" },
  { src: img("photo-1540555700478-4be289fbecef"), alt: "The spa, last light", cat: "wellness" },
  { src: img("photo-1571003123894-1f0594d2b5d9"), alt: "Boats on Phewa Lake", cat: "water" },
  { src: img("photo-1631049307264-da0ec9d70304"), alt: "Courtyard Room", cat: "rooms" },
  { src: img("photo-1615460549969-36fa19521a4f"), alt: "Spa details", cat: "wellness" },
  { src: img("photo-1544735716-392fe2489ffa"), alt: "The valley from above", cat: "around" },
  { src: img("photo-1618773928121-c32242e63f39"), alt: "Suite bedroom", cat: "rooms" },
  { src: img("photo-1445019980597-93fa8acb246c"), alt: "The lake before rain", cat: "water" },
  { src: img("photo-1507089947368-19c1da9775ae"), alt: "A long bath", cat: "wellness" },
  { src: img("photo-1520250497591-112f2f40a3f4"), alt: "The resort at dusk", cat: "around" },
  { src: img("photo-1602002418082-a4443e081dd1"), alt: "Garden Pool Villa", cat: "rooms" },
];

const tabs = [
  { label: "Everything", value: "" },
  { label: "Rooms", value: "rooms" },
  { label: "The Water", value: "water" },
  { label: "Wellness", value: "wellness" },
  { label: "Around", value: "around" },
];

/* The repeating layout rhythm. Heights match within each row:
   8-col × 16/10  ↔  4-col × 4/5   (both = 5 units tall)
   4-col × 4/3 rows are uniform                            */
const pattern = [
  { span: "lg:col-span-8", aspect: "lg:aspect-[16/10]" },
  { span: "lg:col-span-4", aspect: "lg:aspect-[4/5]" },
  { span: "lg:col-span-4", aspect: "lg:aspect-[4/3]" },
  { span: "lg:col-span-4", aspect: "lg:aspect-[4/3]" },
  { span: "lg:col-span-4", aspect: "lg:aspect-[4/3]" },
  { span: "lg:col-span-4", aspect: "lg:aspect-[4/5]" },
  { span: "lg:col-span-8", aspect: "lg:aspect-[16/10]" },
];

export function GalleryGrid() {
  const [tab, setTab] = useState("");
  const [open, setOpen] = useState<number | null>(null);

  const visible = tab ? items.filter((i) => i.cat === tab) : items;

  /* Keyboard + scroll lock for the lightbox */
  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight")
        setOpen((i) => (i === null ? i : (i + 1) % visible.length));
      if (e.key === "ArrowLeft")
        setOpen((i) =>
          i === null ? i : (i - 1 + visible.length) % visible.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, visible.length]);

  return (
    <div className="container mt-12 pb-section">
      {/* Tabs — quiet underlines, consistent with the site */}
      <div className="flex flex-wrap gap-x-8 gap-y-3 border-b border-border">
        {tabs.map((t) => (
          <button
            key={t.label}
            onClick={() => {
              setTab(t.value);
              setOpen(null);
            }}
            className={cn(
              "relative pb-4 text-[0.75rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300",
              tab === t.value
                ? "text-foreground"
                : "text-muted-foreground hover:text-accent"
            )}
          >
            {t.label}
            {tab === t.value && (
              <motion.span
                layoutId="gallery-tab"
                className="absolute inset-x-0 -bottom-px h-0.5 bg-accent"
              />
            )}
          </button>
        ))}
      </div>

      {/* Structured editorial grid */}
      <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
        <AnimatePresence>
          {visible.map((item, i) => {
            const p = pattern[i % pattern.length];
            return (
              <motion.button
                key={item.src}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setOpen(i)}
                className={cn(
                  "group relative block w-full overflow-hidden bg-muted",
                  "aspect-[4/3]", // mobile: everything uniform
                  p.span,
                  p.aspect
                )}
                aria-label={`Open photo: ${item.alt}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 60vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                />
                {/* Caption on hover */}
                <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/60 to-transparent p-4 text-left text-sm text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {item.alt}
                </span>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {open !== null && visible[open] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] flex flex-col bg-black/95"
            onClick={() => setOpen(null)}
          >
            {/* Top bar */}
            <div className="flex items-center justify-between p-5 text-white">
              <span className="text-xs uppercase tracking-[0.22em] text-white/60">
                {String(open + 1).padStart(2, "0")} /{" "}
                {String(visible.length).padStart(2, "0")}
              </span>
              <button
                aria-label="Close"
                onClick={() => setOpen(null)}
                className="p-2 transition-colors hover:text-accent"
              >
                <X className="h-6 w-6" strokeWidth={1.5} />
              </button>
            </div>

            {/* Image */}
            <div
              className="relative mx-auto w-full max-w-6xl flex-1 px-5 pb-5"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={open}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={visible[open].src}
                    alt={visible[open].alt}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom bar */}
            <div
              className="flex items-center justify-between p-5 text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-sm text-white/70">{visible[open].alt}</p>
              <div className="flex gap-3">
                <button
                  aria-label="Previous photo"
                  onClick={() =>
                    setOpen((open - 1 + visible.length) % visible.length)
                  }
                  className="flex h-11 w-11 items-center justify-center border border-white/25 transition-colors hover:border-accent hover:text-accent"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <button
                  aria-label="Next photo"
                  onClick={() => setOpen((open + 1) % visible.length)}
                  className="flex h-11 w-11 items-center justify-center border border-white/25 transition-colors hover:border-accent hover:text-accent"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
