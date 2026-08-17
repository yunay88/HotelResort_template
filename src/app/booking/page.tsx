import type { Metadata } from "next";
import { Suspense } from "react";
import { Reveal } from "@/components/animations/reveal";
import { BookingFlow } from "@/components/booking/booking-flow";

export const metadata: Metadata = {
  title: "Book Your Stay",
  description:
    "Reserve a room at AURA, Pokhara. Dates, room and details on one page. Pay online or at check-in.",
};

export default function BookingPage() {
  return (
    <main className="container pb-section pt-32 md:pt-36">
      <header>
        <Reveal>
          <p className="eyebrow">Reservations</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-5 font-serif text-display-lg">Book your stay.</h1>
        </Reveal>
      </header>

      {/* Suspense is required because the flow reads URL parameters */}
      <Suspense fallback={null}>
        <BookingFlow />
      </Suspense>
    </main>
  );
}