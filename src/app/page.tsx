import { Hero } from "@/components/home/hero";
import { Welcome } from "@/components/home/welcome";
import { RoomsPreview } from "@/components/home/rooms-preview";
import { Experiences } from "@/components/home/experiences";
import { ImageBand } from "@/components/home/image-band";
import { Testimonials } from "@/components/home/testimonials";
import { ClosingCta } from "@/components/home/closing-cta";
import { siteImages } from "@/lib/data/rooms";

export default function Home() {
  return (
    <main>
      <Hero />
      <Welcome />
      <RoomsPreview />
      <Experiences />
      <ImageBand
        src={siteImages.lakeBand}
        alt="Phewa Lake at dusk, seen from the shore"
        line="Evenings here are long, gold, and completely unscheduled."
      />
      <Testimonials />
      <ClosingCta />
    </main>
  );
}