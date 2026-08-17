import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { ParallaxY } from "@/components/animations/parallax";
import { Button } from "@/components/ui/button";
import { siteImages } from "@/lib/data/rooms";

/* ============================================================
   Welcome — first content section after the hero.
   Editorial split layout: copy left, two overlapping images
   right, each drifting at a different parallax speed.
   ============================================================ */

export function Welcome() {
  return (
    <section className="container py-section">
      <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        {/* Copy */}
        <div className="max-w-xl">
          <Reveal>
            <p className="eyebrow">Welcome to AURA</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-serif text-display-lg">
              Five minutes from Lakeside. A different pace entirely.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              AURA sits on a green bend of Phewa Lake, under the long shadow
              of the Annapurnas. The rooms are oak, stone and raw linen. The
              days are yours to waste well: swim before breakfast, row across
              the water, read on the veranda until the light goes.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-8">
              <Button variant="ghost" href="/rooms">
                See the rooms
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Overlapping parallax images */}
        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <ParallaxY speed={0.06}>
            <div className="relative aspect-[3/4] w-4/5 overflow-hidden">
              <Image
                src={siteImages.welcomeA}
                alt="Wooden boats on Phewa Lake in the morning"
                fill
                sizes="(min-width: 1024px) 40vw, 80vw"
                className="object-cover"
              />
            </div>
          </ParallaxY>
          <ParallaxY
            speed={0.14}
            className="absolute -bottom-12 right-0 w-1/2 shadow-2xl"
          >
            <div className="relative aspect-[4/5] overflow-hidden border-8 border-background">
              <Image
                src={siteImages.welcomeB}
                alt="The Annapurna range above the valley"
                fill
                sizes="(min-width: 1024px) 20vw, 40vw"
                className="object-cover"
              />
            </div>
          </ParallaxY>
        </div>
      </div>
    </section>
  );
}