/* ============================================================
   RoomsList — editorial, magazine-style room blocks.
   Big imagery with parallax drift, numbered eyebrows, facts
   as one quiet line, price sitting next to the CTA.
   No filters: with four rooms, calm beats controls.
   ============================================================ */

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/reveal";
import { ParallaxY } from "@/components/animations/parallax";
import { getRooms, type Room } from "@/lib/data/rooms";

export function RoomsList() {
  const rooms = getRooms();

  return (
    <section className="container pb-section pt-16 md:pt-24">
      <div className="space-y-24 md:space-y-36">
        {rooms.map((room, i) => (
          <RoomBlock key={room.id} room={room} index={i} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}

function RoomBlock({
  room,
  index,
  flip,
}: {
  room: Room;
  index: number;
  flip: boolean;
}) {
  return (
    <article
      className={cn(
        "grid items-center gap-10 lg:grid-cols-12 lg:gap-16",
        flip && "lg:[&>*:first-child]:order-2"
      )}
    >
      {/* Photo — large, with a slow parallax drift */}
      <div className="lg:col-span-7">
        <Link
          href={`/rooms/${room.slug}`}
          className="group relative block overflow-hidden bg-muted"
        >
          <ParallaxY speed={0.05}>
            <div className="relative aspect-[3/2]">
              <Image
                src={room.images[0]}
                alt={room.name}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-[1.2s] ease-smooth group-hover:scale-[1.04]"
              />
            </div>
          </ParallaxY>
        </Link>
      </div>

      {/* Story */}
      <div className="lg:col-span-5">
        <Reveal>
          <p className="eyebrow">
            {String(index + 1).padStart(2, "0")} · {room.view}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <Link href={`/rooms/${room.slug}`} className="group inline-block">
            <h2 className="mt-4 font-serif text-display-md transition-colors duration-300 group-hover:text-accent">
              {room.name}
            </h2>
          </Link>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="mt-3 font-serif text-xl italic text-muted-foreground">
            {room.tagline}
          </p>
        </Reveal>

        {/* Facts: one quiet line, no icon grid */}
        <Reveal delay={0.2}>
          <p className="mt-6 text-[0.8125rem] uppercase tracking-[0.18em] text-muted-foreground">
            {room.sizeSqm} m² &nbsp;·&nbsp; Sleeps {room.maxGuests}{" "}
            &nbsp;·&nbsp; {room.bed}
          </p>
        </Reveal>

        <Reveal delay={0.26}>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            {room.description}
          </p>
        </Reveal>

        <Reveal delay={0.32}>
          <div className="mt-8 flex items-center justify-between gap-6 border-t border-border pt-6">
            <p>
              <span className="font-serif text-3xl">${room.pricePerNight}</span>
              <span className="text-sm text-muted-foreground"> / night</span>
            </p>
            <Link
              href={`/rooms/${room.slug}`}
              className="group inline-flex items-center gap-2 text-[0.75rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300 hover:text-accent"
            >
              View room
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </article>
  );
}