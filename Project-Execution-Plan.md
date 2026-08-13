# Project Execution Plan
### Hotel & Resort Website — 2-Person Team, Zero Budget, Real Hotel Client

---

## Project Snapshot (what we now know)

| Question | Answer | What it means for the plan |
|---|---|---|
| Purpose | Real hotel client will actually use this | Can't cut corners on data integrity (no double-booking) or it damages a real business — but *can* launch in stages instead of all-at-once |
| Team | You (frontend) + friend (backend), no one else | Every phase needs exactly one frontend owner and one backend owner — no phase should need a 3rd specialist we don't have |
| Budget | $0 | Every tool choice below is free-tier: Vercel/Netlify, Supabase, Stripe test mode |
| Time | Near full-time, both of you | Realistic to aim for a working MVP in ~3–4 weeks, and a real-money-capable v1 in ~10–12 weeks |
| v1 definition | Bare MVP — browse rooms + fake (non-functional) booking form | We build this *first* as a milestone, then grow it into the real booking engine — not thrown away, extended |
| Payment | Stripe, free/test mode first | Stripe test mode is free forever, no business registration needed to start — we go live later once the hotel is ready to accept real money |
| Content | Mockup/placeholder images for now | We don't block development waiting on the hotel's photographer — real content is a swap-in step near the end |
| Stack | "Whichever is best, keep it simple" | See recommendation below |

---

## Recommended Stack (simple, free, matches Phase 3 of the master plan)

| Layer | Choice | Why |
|---|---|---|
| Frontend framework | **Next.js (App Router) + TypeScript** | Industry-standard, huge amount of AI/community help available for "vibe coding," built-in image optimization (`next/image`), deploys natively to Vercel with zero config |
| Styling/UI | **Tailwind CSS + shadcn/ui** | Fast to build with, looks professional out of the box, not a generic "template" look if you customize the theme (colors, fonts) |
| Backend/DB | **Supabase (Postgres)** | Free tier, built-in Auth, Row-Level Security (RLS) for staff roles, Storage for images later, and Postgres supports the exclusion constraints we need to prevent double-booking |
| Hosting | **Vercel** (free Hobby tier) | Native Next.js support, auto-deploys from GitHub on every push — no DevOps setup needed |
| Payments | **Stripe** (test mode, free) | No cost until you flip to live keys; test mode covers the entire integration and QA process |
| Forms/validation | **React Hook Form + Zod** | Keeps the "fake booking form" and the later real one consistent, catches bad input before it hits the database |
| Images (for now) | **Unsplash/placeholder mockups** | Zero cost, swap for real photos later without changing code — just replace URLs/Storage files |

This is the same architecture the original Phase 3 (System Architecture) called for — Vercel + Supabase/Postgres was already the plan. We're just confirming it and skipping the parts of Phase 3 that assumed a bigger team (e.g., a dedicated Solutions Architect writing a formal API spec doc — you two will just build it directly).

---

## Team Split

| You (Frontend) | Your Friend (Backend) |
|---|---|
| All pages: Home, Rooms, Room Detail, Booking flow UI, Admin UI | Supabase schema, RLS policies, availability logic |
| Component library (via shadcn/ui), responsive layout | API routes / Server Actions for booking, pricing, auth |
| Forms (booking form, later checkout form) | Stripe integration + webhook handling |
| Client-side state, loading/error states | Booking hold/expiry logic, no-double-booking constraint |
| Talks to backend via typed API contracts you both agree on | Defines those API contracts, shares types with frontend |

**Rule of thumb:** agree on the *shape* of the data (what fields a "room" or "booking" object has) before either of you starts building a feature — this is the one thing that causes the most rework in 2-person projects.

---

## Revised Roadmap — MVP-First, Not All 14 Phases at Once

The original 14-phase plan assumes a full specialist team. You have two people. So instead of running every phase, we **collapse and reorder around shipping milestones** — each milestone is a real, demoable version of the site, not a phase that only makes sense combined with 5 others.

### Milestone 0 — Setup (few days)
- GitHub repo, Next.js project scaffolded, Tailwind + shadcn/ui installed
- Supabase project created, connected to Next.js
- Vercel connected to GitHub (auto-deploy on push, working from day one)
- Agree on the core data shapes: `Room`, `RatePlan`, `Booking`, `Property` (even with 1 property, include `property_id` on every table now — costs nothing today, saves a painful migration later)

### Milestone 1 — MVP: Browse + Fake Booking (target: 2–3 weeks)
*This is your stated v1.*
- Home page, Rooms listing, Room detail pages — using mockup images
- Static/seeded room data in Supabase (no real availability logic yet)
- A booking "form" that collects guest details and dates but doesn't actually check availability or take payment yet — submits to a `bookings` table with a `pending`/`inquiry` status
- Deployed and shareable — **this is the version you show the hotel client to get buy-in and feedback early**, before sinking weeks into the hard backend work

### Milestone 2 — Real Booking Engine (target: +2–3 weeks)
- Availability logic: a room can't be booked twice for overlapping dates (Postgres exclusion constraint — this is the single most important backend piece, don't skip or fake it once real guests are involved)
- Booking hold window (10–15 min) so a room is reserved while a guest is mid-checkout
- Search actually filters by real availability, not just showing all rooms

### Milestone 3 — Real Payments (target: +1–2 weeks)
- Stripe integration in **test mode** — full checkout flow, test cards, webhook confirms payment → booking status flips to `confirmed`
- Confirmation email on successful booking (Supabase + a free email service like Resend's free tier)
- Only flip to Stripe **live mode** once the hotel has a real Stripe account and you've both tested the full flow end-to-end in test mode

### Milestone 4 — Basic Admin Panel (target: +2 weeks)
- Simple staff login (Supabase Auth)
- View/manage bookings (confirm, cancel)
- Edit room details and rates (so the hotel doesn't need you two forever)
- Keep this deliberately minimal at first — a table with edit buttons, not a dashboard with charts

### Milestone 5 — Real Content + Launch Prep (target: +1–2 weeks)
- Swap mockup images for the hotel's real photos once available
- Real room data, real rates, real cancellation policy text
- Basic SEO: page titles, meta descriptions, a sitemap — Schema.org markup can come after launch, it's not blocking
- Domain connected, SSL (Vercel handles this automatically)

### Milestone 6 — Soft Launch + Watch Closely (ongoing)
- Go live with Stripe in live mode
- Watch the first handful of real bookings closely together — this replaces the original plan's formal "2-week hypercare window," just scaled to two people instead of a full team

**Total realistic timeline at near-full-time pace: ~10–14 weeks to a real, payment-taking site.** Milestone 1 (your actual MVP) should be achievable in the first 2–3 weeks — get that in front of the hotel client early rather than waiting until everything is done.

---

## What We're Deliberately Skipping For Now (and why that's fine)

| Original plan item | Status | Reasoning |
|---|---|---|
| Multi-language / multi-currency (Phase 9) | Deferred | Not needed until the hotel actually has international guests using the site — add later, architecture doesn't block it |
| eSewa/Khalti alongside Stripe | Deferred | Get Stripe working end-to-end first; adding a second payment provider is much easier once one is proven |
| Full admin reporting dashboard | Deferred | A booking list is enough for v1 staff use — charts/occupancy reports are a nice-to-have, not launch-blocking |
| Formal design system doc / Figma handoff (Phase 2) | Skipped as a formal deliverable | With 2 people, you can iterate directly in code with shadcn/ui's design tokens instead of a separate design phase |
| Dedicated QA/Security Engineer pass (Phase 11) | Replaced with a lightweight checklist | You two test as you go; before going live with real payments, do one focused pass: test double-booking with two browser tabs, test a declined card, test a cancelled booking's refund path |

---

## Immediate Next Steps (this week)

1. Both of you agree on the `Room`, `Booking`, `RatePlan`, `Property` table shapes (30–60 min conversation, write it down).
2. Repo + Supabase + Vercel set up, "Hello World" deployed same day.
3. Start Milestone 1 — you build the Rooms listing page while your friend seeds mock room data into Supabase.

Once Milestone 1 is live, come back and we can turn the mockup site into a short walkthrough/demo script for the hotel client, or start Milestone 2's booking-engine schema in more detail.
