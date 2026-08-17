import type { Metadata } from "next";
import { Reveal } from "@/components/animations/reveal";
import { PageHero } from "@/components/layout/page-hero";
import { GalleryGrid } from "@/components/gallery/gallery-grid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "The lake, the rooms, the mountains and the quiet in between. A look around AURA, Pokhara.",
};

const heroImage =
  "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1920&q=65";

export default function GalleryPage() {
  return (
    <main>
      <PageHero
        image={heroImage}
        alt="Still water on Phewa Lake at first light"
        eyebrow="Gallery"
        title="A look around."
      />

      <section className="container pt-16 md:pt-20">
        <Reveal>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            The rooms, the water, and the mountains that watch over both.
            Real photos replace these when the hotel opens its archive.
          </p>
        </Reveal>
      </section>

      <GalleryGrid />
    </main>
  );
}