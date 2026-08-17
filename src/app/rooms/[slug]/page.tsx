import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BedDouble, Check, Eye, Maximize, Users } from "lucide-react";
import { getRoom, getRooms } from "@/lib/data/rooms";
import { Reveal } from "@/components/animations/reveal";
import { RoomGallery } from "@/components/rooms/room-gallery";
import { ReserveCard, MobileReserveBar } from "@/components/rooms/reserve-card";
import { Policies } from "@/components/rooms/policies";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return getRooms().map((room) => ({ slug: room.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const room = getRoom(params.slug);
  if (!room) return {};
  return {
    title: room.name,
    description: `${room.tagline} ${room.sizeSqm} m², sleeps ${room.maxGuests}, from $${room.pricePerNight} a night.`,
  };
}

export default function RoomDetailPage({ params }: Props) {
  const room = getRoom(params.slug);
  if (!room) notFound();

  const others = getRooms().filter((r) => r.id !== room.id);

  return (
    <main className="pb-24 pt-28 md:pt-32 lg:pb-0">
      <div className="container">
        {/* Back link */}
        <Reveal>
          <Link
            href="/rooms"
            className="group inline-flex items-center gap-2 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-accent"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
              strokeWidth={1.5}
            />
            All rooms
          </Link>
        </Reveal>

        {/* Title */}
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Reveal>
              <p className="eyebrow">{room.view}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-4 font-serif text-display-lg">{room.name}</h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-3 max-w-xl text-lg text-muted-foreground">
                {room.tagline}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Content grid: left = room, right = sticky reserve card */}
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px]">
          <div className="min-w-0">
            <Reveal>
              <RoomGallery images={room.images} name={room.name} />
            </Reveal>

            {/* Facts */}
            <Reveal>
              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-border py-7 text-sm sm:grid-cols-4">
                <Fact icon={Maximize} label={`${room.sizeSqm} m²`} />
                <Fact icon={Users} label={`Sleeps ${room.maxGuests}`} />
                <Fact icon={BedDouble} label={room.bed} />
                <Fact icon={Eye} label={room.view} />
              </dl>
            </Reveal>

            {/* Description */}
            <Reveal>
              <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {room.description}
              </p>
            </Reveal>

            {/* Amenities */}
            <Reveal>
              <div className="mt-12">
                <h2 className="font-serif text-display-md">In the room</h2>
                <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                  {room.amenities.map((a) => (
                    <li key={a} className="flex items-center gap-3 text-sm">
                      <Check
                        className="h-4 w-4 shrink-0 text-accent"
                        strokeWidth={2}
                      />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Policies */}
            <Reveal>
              <div className="mt-12">
                <h2 className="font-serif text-display-md">Good to know</h2>
                <Policies />
              </div>
            </Reveal>
          </div>

          {/* Sticky reserve card (desktop) */}
          <div className="hidden lg:block">
            <ReserveCard room={room} />
          </div>
        </div>

        {/* Other rooms */}
        <section className="mt-24 border-t border-border pt-16">
          <Reveal>
            <h2 className="font-serif text-display-md">Other rooms</h2>
          </Reveal>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {others.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.08}>
                <Link href={`/rooms/${r.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <Image
                      src={r.images[0]}
                      alt={r.name}
                      fill
                      sizes="(min-width: 768px) 30vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 font-serif text-xl transition-colors duration-300 group-hover:text-accent">
                    {r.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    From ${r.pricePerNight} / night
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      {/* Mobile sticky reserve bar */}
      <MobileReserveBar room={room} />
    </main>
  );
}

function Fact({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 text-muted-foreground">
      <Icon className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
      <dd className="truncate">{label}</dd>
    </div>
  );
}