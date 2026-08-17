import type { Metadata } from "next";
import Image from "next/image";
import { RoomsList } from "@/components/rooms/rooms-list";
import { Reveal, MaskedLines } from "@/components/animations/reveal";
import { ParallaxY } from "@/components/animations/parallax";
import { siteImages } from "@/lib/data/rooms";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "Four rooms by the water: Lake View Deluxe, Himalayan Suite, Garden Pool Villa and Courtyard Room. From $90 a night.",
};

export default function RoomsPage() {
  return (
    <main>
      {/* ---- Full-bleed hero ---- */}
      <header className="relative h-[65vh] min-h-[420px] overflow-hidden bg-dark">
        <ParallaxY speed={0.1} className="absolute -top-[12%] left-0 h-[124%] w-full">
          <Image
            src={siteImages.resort}
            alt="A room at AURA with the lights on at dusk"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </ParallaxY>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/70" />

        <div className="container relative z-10 flex h-full flex-col justify-end pb-14">
          <Reveal>
            <p className="eyebrow">Rooms &amp; Suites</p>
          </Reveal>
          <h1 className="mt-4 max-w-2xl font-serif text-display-xl text-white">
            <MaskedLines delay={0.15} lines={["Sleep by the water."]} />
          </h1>
        </div>
      </header>

      {/* ---- Intro line ---- */}
      <section className="container flex flex-wrap items-end justify-between gap-6 pt-16 md:pt-20">
        <Reveal>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            Four rooms, one villa, no two alike. Every one faces something
            worth waking for: the lake, the range, or the garden. Breakfast
            always included.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-sm uppercase tracking-[0.22em] text-muted-foreground">
            From <span className="font-serif text-2xl normal-case tracking-normal text-foreground">$90</span> / night
          </p>
        </Reveal>
      </section>

      <RoomsList />
    </main>
  );
}