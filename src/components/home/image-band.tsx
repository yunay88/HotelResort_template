import Image from "next/image";
import { ParallaxY } from "@/components/animations/parallax";
import { Reveal } from "@/components/animations/reveal";

/* ============================================================
   ImageBand — full-bleed photo between sections, drifting
   slower than the page (parallax). Pure atmosphere with one
   line of copy. The image is taller than its window so the
   drift never shows an edge.
   ============================================================ */

type ImageBandProps = {
  src: string;
  alt: string;
  line?: string;
};

export function ImageBand({ src, alt, line }: ImageBandProps) {
  return (
    <section className="relative h-[60vh] overflow-hidden md:h-[75vh]">
      <ParallaxY speed={0.12} className="absolute -top-[15%] left-0 h-[130%] w-full">
        <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
      </ParallaxY>
      <div className="absolute inset-0 bg-black/25" />
      {line && (
        <div className="container relative z-10 flex h-full items-end pb-14">
          <Reveal>
            <p className="max-w-lg font-serif text-display-md text-white">
              {line}
            </p>
          </Reveal>
        </div>
      )}
    </section>
  );
}