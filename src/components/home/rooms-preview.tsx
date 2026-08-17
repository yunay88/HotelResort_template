import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { getRooms } from "@/lib/data/rooms";

/* ============================================================
   RoomsPreview — three rooms on the home page, editorial grid.
   Hover: photo scales inside its fixed frame, arrow slides in.
   ============================================================ */

export function RoomsPreview() {
  const rooms = getRooms().slice(0, 3);

  return (
    <section className="container py-section">
      {/* Heading row */}
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Reveal>
            <p className="eyebrow">Rooms &amp; Suites</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 max-w-lg font-serif text-display-lg">
              Four ways to sleep by the lake.
            </h2>
          </Reveal>
        </div>
        <Reveal delay={0.2}>
          <Button variant="ghost" href="/rooms">
            All rooms
          </Button>
        </Reveal>
      </div>

      {/* Cards */}
      <div className="mt-14 grid gap-10 md:grid-cols-3">
        {rooms.map((room, i) => (
          <Reveal key={room.id} delay={i * 0.12}>
            <Link href={`/rooms/${room.slug}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <Image
                  src={room.images[0]}
                  alt={room.name}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl transition-colors duration-300 group-hover:text-accent">
                    {room.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {room.tagline}
                  </p>
                </div>
                <ArrowRight
                  className="mt-1.5 h-5 w-5 shrink-0 -translate-x-2 opacity-0 transition-all duration-300 ease-smooth group-hover:translate-x-0 group-hover:opacity-100 group-hover:text-accent"
                  strokeWidth={1.5}
                />
              </div>
              <p className="mt-3 text-sm">
                <span className="text-muted-foreground">From </span>
                <span className="font-medium">${room.pricePerNight}</span>
                <span className="text-muted-foreground"> / night</span>
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}