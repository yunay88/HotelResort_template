"use client";

/* ============================================================
   ReserveCard — the sticky booking card on the room page.
   Live price math (nights × rate), then hands everything to
   /booking via URL params. Real availability comes later
   with the backend.

   MobileReserveBar — thin fixed bar at the bottom of the
   screen on phones, so the price + Reserve button never
   leave the guest's thumb.
   ============================================================ */

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Room } from "@/lib/data/rooms";

function useBookingState(room: Room) {
  const router = useRouter();
  const [today, setToday] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  const nights =
    checkIn && checkOut
      ? Math.max(
          0,
          Math.round(
            (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
              86_400_000
          )
        )
      : 0;

  function reserve() {
    const params = new URLSearchParams();
    params.set("room", room.slug);
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    params.set("guests", guests);
    router.push(`/booking?${params.toString()}`);
  }

  return {
    today,
    checkIn,
    setCheckIn,
    checkOut,
    setCheckOut,
    guests,
    setGuests,
    nights,
    reserve,
  };
}

export function ReserveCard({ room }: { room: Room }) {
  const s = useBookingState(room);
  const total = s.nights * room.pricePerNight;

  return (
    <aside className="sticky top-28 border border-border bg-card p-7 shadow-sm">
      <p>
        <span className="font-serif text-3xl">${room.pricePerNight}</span>
        <span className="text-sm text-muted-foreground"> / night</span>
      </p>

      <form
        className="mt-6 space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          s.reserve();
        }}
      >
        <Field label="Check in">
          <input
            type="date"
            required
            min={s.today}
            value={s.checkIn}
            onChange={(e) => s.setCheckIn(e.target.value)}
            className="w-full bg-transparent py-1 text-sm [color-scheme:light] focus:outline-none"
          />
        </Field>

        <Field label="Check out">
          <input
            type="date"
            required
            min={s.checkIn || s.today}
            value={s.checkOut}
            onChange={(e) => s.setCheckOut(e.target.value)}
            className="w-full bg-transparent py-1 text-sm [color-scheme:light] focus:outline-none"
          />
        </Field>

        <Field label="Guests">
          <select
            value={s.guests}
            onChange={(e) => s.setGuests(e.target.value)}
            className="w-full bg-transparent py-1 text-sm [color-scheme:light] focus:outline-none"
          >
            {Array.from({ length: room.maxGuests }, (_, i) => i + 1).map(
              (n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "guest" : "guests"}
                </option>
              )
            )}
          </select>
        </Field>

        {/* Price breakdown appears once dates are chosen */}
        {s.nights > 0 && (
          <div className="space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>
                ${room.pricePerNight} × {s.nights} night
                {s.nights > 1 ? "s" : ""}
              </span>
              <span>${total}</span>
            </div>
            <div className="flex justify-between font-medium">
              <span>Total</span>
              <span>${total}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Taxes included. Breakfast included.
            </p>
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-primary px-6 py-4 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-primary-foreground transition-colors duration-300 ease-smooth hover:bg-accent hover:text-accent-foreground"
        >
          Reserve
        </button>
        <p className="text-center text-xs text-muted-foreground">
          No payment yet. We confirm by email first.
        </p>
      </form>
    </aside>
  );
}

export function MobileReserveBar({ room }: { room: Room }) {
  const s = useBookingState(room);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-border bg-background/95 px-5 py-3 backdrop-blur-md lg:hidden">
      <p className="text-sm">
        <span className="font-serif text-xl">${room.pricePerNight}</span>
        <span className="text-muted-foreground"> / night</span>
      </p>
      <button
        onClick={s.reserve}
        className="bg-primary px-7 py-3.5 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-primary-foreground transition-colors duration-300 ease-smooth hover:bg-accent hover:text-accent-foreground"
      >
        Reserve
      </button>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block border-b border-border pb-1 focus-within:border-accent">
      <span className="mb-1.5 block text-[0.6875rem] uppercase tracking-[0.22em] text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}