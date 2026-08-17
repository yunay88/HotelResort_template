"use client";

/* ============================================================
   BookingBar — solid white booking widget in the hero.
   Clean card, dark text, brand-green button. Sends dates +
   guests to /booking as URL params. Real availability comes
   with the backend.
   ============================================================ */

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export function BookingBar() {
  const router = useRouter();
  const [today, setToday] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  // Set min date on the client to avoid server/client date mismatch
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

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    params.set("guests", guests);
    router.push(`/booking?${params.toString()}`);
  }

  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.9, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="grid w-fit grid-cols-[auto_auto_auto_auto] items-end gap-6 bg-white px-7 py-5 shadow-2xl"
    >
      <Field label="Check in">
        <input
          type="date"
          required
          min={today}
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="w-36 bg-transparent py-1 text-sm text-foreground [color-scheme:light] focus:outline-none"
        />
      </Field>

      <Field label={nights > 0 ? `Check out · ${nights} night${nights > 1 ? "s" : ""}` : "Check out"}>
        <input
          type="date"
          required
          min={checkIn || today}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="w-36 bg-transparent py-1 text-sm text-foreground [color-scheme:light] focus:outline-none"
        />
      </Field>

      <Field label="Guests">
        <select
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="w-28 bg-transparent py-1 pr-4 text-sm text-foreground [color-scheme:light] focus:outline-none"
        >
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </Field>

      <button
        type="submit"
        className="bg-primary px-6 py-3.5 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-primary-foreground transition-colors duration-300 ease-smooth hover:bg-accent hover:text-accent-foreground"
      >
        Check Availability
      </button>
    </motion.form>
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
      <span className="mb-2 block text-[0.6875rem] uppercase tracking-[0.22em] text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}