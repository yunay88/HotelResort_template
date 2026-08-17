"use client";

/* ============================================================
   BookingFlow — one-page booking, the way modern hotel
   checkouts work:

   Step 1 · Your stay   — dates + guests, room, your details,
                          all on one page with a live summary
                          card on the right.
                          · Came from a room page? The room is
                            already chosen (change it anytime).
                          · Came directly? Pick dates first and
                            the site suggests fitting rooms.
   Step 2 · Review & pay — everything on one card + choose:
                          pay at check-in, or online.
   Step 3 · Confirmed    — reference + summary.

   Survives refresh (sessionStorage). The fake submit swaps
   for the real backend later, nothing else changes.
   ============================================================ */

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Banknote, Check, CreditCard, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { getRooms, getRoom } from "@/lib/data/rooms";
import { GuestForm, type GuestDetails } from "./guest-form";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "aura-booking";
const steps = ["Your stay", "Review & pay", "Confirmed"];

type PayMethod = "checkin" | "online";

/* Fake server call — the backend swaps this for a real one */
async function submitBooking(): Promise<string> {
  await new Promise((r) => setTimeout(r, 1400));
  return "AURA-" + Math.random().toString(36).slice(2, 7).toUpperCase();
}

function nightsBetween(a: string, b: string) {
  if (!a || !b) return 0;
  return Math.max(
    0,
    Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86_400_000)
  );
}

export function BookingFlow() {
  const params = useSearchParams();

  const [step, setStep] = useState(0);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [roomSlug, setRoomSlug] = useState("");
  const [guest, setGuest] = useState<GuestDetails | null>(null);
  const [payMethod, setPayMethod] = useState<PayMethod>("checkin");
  const [reference, setReference] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [today, setToday] = useState("");

  /* Restore saved progress, then let URL params override */
  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
    let saved: any = {};
    try {
      saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}");
    } catch {}
    setCheckIn(params.get("checkIn") ?? saved.checkIn ?? "");
    setCheckOut(params.get("checkOut") ?? saved.checkOut ?? "");
    setGuests(Number(params.get("guests") ?? saved.guests ?? 2));
    setRoomSlug(params.get("room") ?? saved.roomSlug ?? "");
    if (saved.guest) setGuest(saved.guest);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Save progress on every change */
  useEffect(() => {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ checkIn, checkOut, guests, roomSlug, guest })
    );
  }, [checkIn, checkOut, guests, roomSlug, guest]);

  const nights = nightsBetween(checkIn, checkOut);
  const room = getRoom(roomSlug);
  const total = room ? nights * room.pricePerNight : 0;
  const datesChosen = nights > 0;

  /* Room no longer fits the guest count? Drop it. */
  useEffect(() => {
    if (room && room.maxGuests < guests) setRoomSlug("");
  }, [guests, room]);

  function handleDetails(details: GuestDetails) {
    setGuest(details);
    setStep(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function confirm() {
    setSubmitting(true);
    const ref = await submitBooking();
    setReference(ref);
    setSubmitting(false);
    setStep(2);
    sessionStorage.removeItem(STORAGE_KEY);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="mt-10">
      {/* ---- Progress ---- */}
      <ol className="flex max-w-xl items-center gap-3">
        {steps.map((label, i) => {
          const done = i < step;
          const active = i === step;
          return (
            <li key={label} className="flex flex-1 items-center gap-3">
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center border text-xs transition-colors duration-300",
                  done && "border-accent bg-accent text-accent-foreground",
                  active && "border-primary bg-primary text-primary-foreground",
                  !done && !active && "border-border text-muted-foreground"
                )}
              >
                {done ? <Check className="h-4 w-4" strokeWidth={2} /> : i + 1}
              </span>
              <span
                className={cn(
                  "hidden text-[0.6875rem] uppercase tracking-[0.18em] sm:block",
                  active ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {label}
              </span>
              {i < steps.length - 1 && (
                <span className="h-px flex-1 bg-border" aria-hidden />
              )}
            </li>
          );
        })}
      </ol>

      {/* ---- Content + live summary sidebar ---- */}
      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* ============ STEP 1 · YOUR STAY ============ */}
              {step === 0 && (
                <div className="space-y-14">
                  {/* -- Dates & guests -- */}
                  <section>
                    <h2 className="font-serif text-2xl">Dates &amp; guests</h2>
                    <div className="mt-6 grid gap-6 sm:grid-cols-3">
                      <Field label="Check in">
                        <input
                          type="date"
                          min={today}
                          value={checkIn}
                          onChange={(e) => setCheckIn(e.target.value)}
                          className="w-full bg-transparent py-1 text-sm [color-scheme:light] focus:outline-none"
                        />
                      </Field>
                      <Field
                        label={
                          datesChosen
                            ? `Check out · ${nights} night${nights > 1 ? "s" : ""}`
                            : "Check out"
                        }
                      >
                        <input
                          type="date"
                          min={checkIn || today}
                          value={checkOut}
                          onChange={(e) => setCheckOut(e.target.value)}
                          className="w-full bg-transparent py-1 text-sm [color-scheme:light] focus:outline-none"
                        />
                      </Field>
                      <Field label="Guests">
                        <select
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className="w-full bg-transparent py-1 text-sm [color-scheme:light] focus:outline-none"
                        >
                          {[1, 2, 3, 4, 5, 6].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "guest" : "guests"}
                            </option>
                          ))}
                        </select>
                      </Field>
                    </div>
                    {checkIn && checkOut && !datesChosen && (
                      <p className="mt-3 text-sm text-destructive">
                        Check-out must be after check-in.
                      </p>
                    )}
                  </section>

                  {/* -- Room -- */}
                  <section>
                    <h2 className="font-serif text-2xl">Your room</h2>

                    {/* Already chosen: quiet confirmation, no re-choosing */}
                    {room ? (
                      <div className="mt-6 flex items-center gap-5 border border-border bg-card p-4">
                        <div className="relative h-20 w-28 shrink-0 overflow-hidden bg-muted">
                          <Image
                            src={room.images[0]}
                            alt={room.name}
                            fill
                            sizes="120px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-lg">
                            {room.name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            ${room.pricePerNight} / night
                            {datesChosen && <> · ${total} total</>}
                          </p>
                        </div>
                        <button
                          onClick={() => setRoomSlug("")}
                          className="shrink-0 text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-muted-foreground underline-offset-4 hover:text-accent hover:underline"
                        >
                          Change
                        </button>
                      </div>
                    ) : !datesChosen ? (
                      <p className="mt-6 border border-dashed border-border p-6 text-sm text-muted-foreground">
                        Choose your dates above and we will suggest rooms that
                        fit your stay.
                      </p>
                    ) : (
                      /* Suggestions based on dates + guests */
                      <div className="mt-6 grid gap-5 sm:grid-cols-2">
                        {getRooms()
                          .filter((r) => r.maxGuests >= guests)
                          .map((r) => (
                            <button
                              key={r.id}
                              onClick={() => setRoomSlug(r.slug)}
                              className="group border border-border text-left transition-all duration-300 hover:border-accent/60"
                            >
                              <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                                <Image
                                  src={r.images[0]}
                                  alt={r.name}
                                  fill
                                  sizes="(min-width: 640px) 35vw, 100vw"
                                  className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                                />
                              </div>
                              <div className="flex items-center justify-between gap-3 p-4">
                                <div>
                                  <h3 className="font-serif text-lg">
                                    {r.name}
                                  </h3>
                                  <p className="mt-0.5 text-sm text-muted-foreground">
                                    ${r.pricePerNight} / night · $
                                    {r.pricePerNight * nights} total
                                  </p>
                                </div>
                                <span className="text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-accent">
                                  Select
                                </span>
                              </div>
                            </button>
                          ))}
                      </div>
                    )}
                  </section>

                  {/* -- Details: appears once dates + room are set -- */}
                  {datesChosen && room && (
                    <motion.section
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <h2 className="font-serif text-2xl">Your details</h2>
                      <GuestForm
                        defaultValues={guest ?? undefined}
                        onSubmit={handleDetails}
                        buttonLabel="Continue to review"
                      />
                    </motion.section>
                  )}
                </div>
              )}

              {/* ============ STEP 2 · REVIEW & PAY ============ */}
              {step === 1 && room && guest && (
                <div>
                  <h2 className="font-serif text-2xl">Almost there.</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Check everything once, choose how you want to pay.
                  </p>

                  {/* Review card */}
                  <dl className="mt-8 space-y-3 border border-border bg-card p-7 text-sm">
                    <Row k="Room" v={room.name} />
                    <Row k="Dates" v={`${checkIn} → ${checkOut}`} />
                    <Row
                      k="Guests"
                      v={`${guests} guest${guests > 1 ? "s" : ""} · ${nights} night${nights > 1 ? "s" : ""}`}
                    />
                    <Row k="Name" v={`${guest.firstName} ${guest.lastName}`} />
                    <Row k="Email" v={guest.email} />
                    <Row k="Phone" v={guest.phone} />
                    {guest.requests && <Row k="Requests" v={guest.requests} />}
                    <div className="flex justify-between border-t border-border pt-3 text-base font-medium">
                      <dt>Total</dt>
                      <dd>${total}</dd>
                    </div>
                  </dl>

                  {/* Payment choice */}
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <PayOption
                      icon={Banknote}
                      title="Pay at check-in"
                      text="Settle by cash or card when you arrive. Nothing charged today."
                      selected={payMethod === "checkin"}
                      onClick={() => setPayMethod("checkin")}
                    />
                    <PayOption
                      icon={CreditCard}
                      title="Pay online"
                      text="We email you a secure payment link with your confirmation."
                      selected={payMethod === "online"}
                      onClick={() => setPayMethod("online")}
                    />
                  </div>

                  <div className="mt-10 flex gap-4">
                    <Button variant="outline" onClick={() => setStep(0)}>
                      Back
                    </Button>
                    <Button onClick={confirm} disabled={submitting}>
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Confirming
                        </>
                      ) : (
                        "Confirm booking"
                      )}
                    </Button>
                  </div>
                </div>
              )}

              {/* ============ STEP 3 · CONFIRMED ============ */}
              {step === 2 && room && (
                <div className="text-center lg:text-left">
                  <motion.svg viewBox="0 0 52 52" className="mx-auto h-20 w-20 lg:mx-0" aria-hidden>
                    <motion.circle
                      cx="26" cy="26" r="24" fill="none"
                      stroke="hsl(var(--accent))" strokeWidth="1.5"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                    />
                    <motion.path
                      d="M15 27l8 8 15-16" fill="none"
                      stroke="hsl(var(--primary))" strokeWidth="2.5" strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
                    />
                  </motion.svg>

                  <h2 className="mt-8 font-serif text-display-md">
                    Request received{guest ? `, ${guest.firstName}` : ""}.
                  </h2>
                  <p className="mt-4 max-w-md text-muted-foreground lg:max-w-none">
                    We will confirm your stay by email within a few hours.
                    {payMethod === "online"
                      ? " Your payment link will be in that email."
                      : " Nothing has been charged. You pay at check-in."}
                  </p>

                  <div className="mx-auto mt-10 max-w-sm border border-border bg-card p-7 text-left text-sm lg:mx-0">
                    <p className="text-eyebrow uppercase tracking-[0.22em] text-accent">
                      Booking reference
                    </p>
                    <p className="mt-1 font-serif text-2xl">{reference}</p>
                    <dl className="mt-5 space-y-2 text-muted-foreground">
                      <Row k="Room" v={room.name} />
                      <Row k="Dates" v={`${checkIn} → ${checkOut}`} />
                      <Row
                        k="Payment"
                        v={payMethod === "online" ? "Online, link by email" : "At check-in"}
                      />
                      <Row k="Total" v={`$${total}`} />
                    </dl>
                  </div>

                  <div className="mt-10">
                    <Button href="/">Back to home</Button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ---- Live summary sidebar (desktop) ---- */}
        {step < 2 && (
          <aside className="hidden lg:block">
            <div className="sticky top-28 border border-border bg-card">
              <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                {room ? (
                  <Image
                    src={room.images[0]}
                    alt={room.name}
                    fill
                    sizes="340px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                    No room selected yet
                  </div>
                )}
              </div>
              <div className="p-6">
                <p className="font-serif text-xl">
                  {room ? room.name : "Your stay"}
                </p>
                <dl className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <Row k="Check in" v={checkIn || "—"} />
                  <Row k="Check out" v={checkOut || "—"} />
                  <Row k="Guests" v={String(guests)} />
                  {datesChosen && room && (
                    <>
                      <Row
                        k={`$${room.pricePerNight} × ${nights} night${nights > 1 ? "s" : ""}`}
                        v={`$${total}`}
                      />
                      <div className="flex justify-between border-t border-border pt-3 font-medium text-foreground">
                        <dt>Total</dt>
                        <dd>${total}</dd>
                      </div>
                    </>
                  )}
                </dl>
                <p className="mt-4 text-xs text-muted-foreground">
                  Taxes and breakfast included.
                </p>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

/* ---------- small pieces ---------- */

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

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt>{k}</dt>
      <dd className="text-right text-foreground">{v}</dd>
    </div>
  );
}

function PayOption({
  icon: Icon,
  title,
  text,
  selected,
  onClick,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  text: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      role="radio"
      aria-checked={selected}
      className={cn(
        "border p-5 text-left transition-all duration-300",
        selected
          ? "border-accent bg-accent/5 ring-1 ring-accent"
          : "border-border hover:border-accent/60"
      )}
    >
      <div className="flex items-center justify-between">
        <Icon
          className={cn("h-5 w-5", selected ? "text-accent" : "text-muted-foreground")}
          strokeWidth={1.5}
        />
        {selected && <Check className="h-4 w-4 text-accent" strokeWidth={2} />}
      </div>
      <p className="mt-3 font-medium">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{text}</p>
    </button>
  );
}
