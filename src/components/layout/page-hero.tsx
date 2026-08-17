import Image from "next/image";
import { ParallaxY } from "@/components/animations/parallax";
import { Reveal, MaskedLines } from "@/components/animations/reveal";

/* ============================================================
   PageHero — the one hero every inner page uses.
   Same recipe as the Rooms page: full-bleed image, parallax
   drift, scrim, eyebrow + masked serif title, bottom-left.
   One component = every page opens the same way = consistency.
   ============================================================ */

type PageHeroProps = {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
};

export function PageHero({ image, alt, eyebrow, title }: PageHeroProps) {
  return (
    <header className="relative h-[55vh] min-h-[400px] overflow-hidden bg-dark">
      <ParallaxY speed={0.1} className="absolute -top-[12%] left-0 h-[124%] w-full">
        <Image
          src={image}
          alt={alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </ParallaxY>
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/70" />

      <div className="container relative z-10 flex h-full flex-col justify-end pb-14">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
        <h1 className="mt-4 max-w-2xl font-serif text-display-xl text-white">
          <MaskedLines delay={0.15} lines={[title]} />
        </h1>
      </div>
    </header>
  );
}