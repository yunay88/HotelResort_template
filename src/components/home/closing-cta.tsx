import Image from "next/image";
import { ParallaxY } from "@/components/animations/parallax";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { siteImages } from "@/lib/data/rooms";

/* ============================================================
   ClosingCta — the last word before the footer.
   Full-bleed photo, short line, one button.
   ============================================================ */

export function ClosingCta() {
  return (
    <section className="relative overflow-hidden">
      <ParallaxY speed={0.1} className="absolute -top-[15%] left-0 h-[130%] w-full">
        <Image
          src={siteImages.resort}
          alt="The resort at dusk with the lights on"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </ParallaxY>
      <div className="absolute inset-0 bg-black/45" />

      <div className="container relative z-10 flex min-h-[70vh] flex-col items-center justify-center py-section text-center text-white">
        <Reveal>
          <p className="eyebrow">Rooms from $90 a night</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-5 max-w-2xl font-serif text-display-lg">
            Stay a while. The mountains are not going anywhere.
          </h2>
        </Reveal>
        <Reveal delay={0.25}>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="/booking" variant="light">
              Book your stay
            </Button>
            <Button
              href="/rooms"
              variant="light"
              className="border-transparent bg-white text-foreground hover:bg-accent hover:text-accent-foreground"
            >
              See the rooms
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}