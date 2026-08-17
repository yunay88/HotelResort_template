# V1 Frontend Report — AURA, Lakeside Resort & Spa
**Project:** Hotel & Resort Website · Frontend Phase 1 (Milestone 1 of the Project Execution Plan)
**Status:** ✅ Complete — production build passing, all routes live
**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · GSAP + Lenis
**Date:** August 2026

---

## 1. What This Is

The complete Phase 1 frontend for a real hotel client's booking website, built by the frontend half of a 2-person team on a $0 budget. Everything runs on **typed mock data** shaped exactly like the future Supabase tables, so the backend (Milestone 2+) plugs in by swapping a handful of functions — no component ever changes.

Per the execution plan, this is Milestone 1: *"browse rooms + booking form"* — but built to the standard of the Frontend Plan: cinematic, animated, luxury-grade, conversion-aware.

**Brand (placeholder, easy to re-skin):** AURA — Lakeside Resort & Spa, Pokhara. Ivory / deep lake-forest green / muted brass. All colors are CSS variables: a rebrand is a one-file edit.

---

## 2. Delivered vs. the Plans

### Against the Project Execution Plan (Milestone 1)
| Plan item | Status |
|---|---|
| Home page | ✅ Done, fully choreographed |
| Rooms listing | ✅ Done, editorial redesign after client feedback |
| Room detail pages | ✅ Done (4 pages via dynamic route) |
| Booking "form" collecting guest details + dates | ✅ Done — exceeded: full 3-step flow w/ payment preference |
| Mockup images | ✅ Curated, verified Unsplash set (~25 images, all checked HTTP 200) |
| Data shapes with property_id on every table | ✅ `Property`, `Room` types carry `propertyId`; `RatePlan`/`Booking` shapes ready for backend agreement |
| Deployed/shareable | ⚙️ Builds statically (13 pages) — ready for Vercel push |

### Against the Frontend Plan (design/UX spec)
| Spec | Status |
|---|---|
| Design system (tokens, serif+sans, fluid type) | ✅ |
| Motion plan (Lenis, GSAP parallax, pinned section, masked reveals, micro-interactions) | ✅ |
| Booking flow ≤ 4 steps | ✅ (3 steps) |
| Sticky reserve card + mobile sticky bar | ✅ |
| CTA in first viewport on every page | ✅ |
| Supporting pages (Gallery, Contact, 404) | ✅ (About page deferred — see §10) |
| `prefers-reduced-motion` respected | ✅ globally (CSS kill-switch + per-component checks) |
| React Hook Form + Zod validation | ✅ (booking + contact) |

---

## 3. Tech Stack & Why

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 14.2, App Router, `src/` layout, TypeScript | Plan requirement; static generation; Vercel-native |
| Styling | Tailwind CSS 3.4 + custom design tokens | Fast iteration, tokens enforce consistency |
| Smooth scroll | **Lenis** (lerp 0.08) | The "buttery" site-wide feel; synced to GSAP ticker |
| Scroll animation | **GSAP + ScrollTrigger** | Parallax scrubbing (`ParallaxY`) |
| UI animation | **Framer Motion** | Reveals, masked lines, page elements, lightbox, accordions, tab indicator |
| Icons | lucide-react (SVG only, never emoji) | Skill-guide rule |
| Forms | React Hook Form + Zod + @hookform/resolvers | Same setup the future real checkout will use |
| Utilities | clsx + tailwind-merge (`cn()` helper) | Safe class merging |
| Fonts | `next/font` self-hosted Google fonts | Zero layout shift, no external requests |

---

## 4. Design System

**File:** `src/app/globals.css` (tokens) + `tailwind.config.ts` (theme)

### Colors (HSL CSS variables → Tailwind semantic names)
| Token | Value | Use |
|---|---|---|
| `--background` | warm ivory `#FAF8F4` | page base |
| `--foreground` | warm charcoal `#211F1C` | text |
| `--primary` | deep lake-forest `#1F3833` | brand, CTAs, logo |
| `--accent` | muted brass `#B9975B` | hovers, eyebrows, highlights — kept under ~10% of any screen |
| `--muted` | soft sand `#F0EDE6` | alt surfaces |
| `--dark` | near-black green `#131F1C` | dark sections: experiences, testimonials, footer, menu, 404 |
| `--destructive` | muted terracotta | form errors |

### Typography
- **Fraunces** (serif) — all headings, the luxury voice. Fluid sizes via `clamp()`: `text-display-xl/lg/md`.
- **Figtree** (sans) — body & UI, 16px+ base, line-height 1.5–1.7.
- **Eyebrow style** — small caps, 0.22em letterspacing, brass. The editorial label above every heading, used on every page.

### Other tokens
- `py-section` = `clamp(4rem, 10vw, 9rem)` — consistent section rhythm
- `ease-smooth` = `cubic-bezier(0.22, 1, 0.36, 1)` — the one easing curve used everywhere
- `--radius: 2px` — sharp, editorial corners
- Branded gold focus ring on `:focus-visible` (never removed)
- Global `prefers-reduced-motion` kill-switch in CSS

---

## 5. Page Inventory (13 static routes)

### `/` Home (the showpiece)
1. **Hero** — full-screen photo (mountain lake at dusk), Ken Burns settle (scale 1.18→1.05), staggered masked-line headline, scroll parallax (image at ~0.8× speed), content fade-out on scroll, **solid white booking widget** bottom-center (dates + guests → `/booking` with params), mobile CTA fallback.
2. **Welcome** — asymmetric split, two overlapping images drifting at different parallax speeds (0.06 / 0.14).
3. **Rooms preview** — 3 cards, hover: photo zoom in fixed frame + gold title + arrow slide-in.
4. **Experiences** — *the flagship*: desktop section **pins** for 4×80vh while Pool → Spa → Table → Mountains crossfade (all images stay mounted — opacity swap only, zero reload flash). Clean layout: headline + description bottom-left. Mobile: stacked list, no pinning.
5. **Image band** — full-bleed lake photo, 130% height parallax so the drift never shows an edge.
6. **Testimonials** — dark band, centered large serif quotes, auto-advance 7s + arrows + counter.
7. **Closing CTA** — parallax photo, "Stay a while." + two buttons.

### `/rooms` Listing (redesigned after feedback)
Full-bleed `PageHero` ("Sleep by the water.") → intro line + "From $90/night" → **magazine blocks**: alternating 7/5-column rows, numbered eyebrows (01 · Phewa Lake), italic serif taglines, facts as one quiet uppercase line (no icon grids), price on a hairline rule beside the CTA, images with parallax + slow hover zoom. No filters (4 rooms — calm beats controls).

### `/rooms/[slug]` Room Detail ×4 (conversion page)
Back link → title block → **gallery** (crossfade main + gold-ring thumbnails) → facts strip → description → amenities checklist → **policies accordion** (animated height, + rotates to ×) → **sticky reserve card** (desktop right rail: dates, guests capped at room capacity, live price math, Reserve → `/booking` with everything as params) → **mobile sticky bottom bar** (price + Reserve in thumb zone) → other-rooms grid. Wrong slug → 404. `generateStaticParams` + per-room metadata.

### `/booking` Booking Flow (redesigned after feedback)
One-page modern hotel checkout, 3 steps with progress bar + **live summary sidebar** (sticky, updates as you type):
1. **Your stay** — dates & guests + room + your details on one page. From a room page: room arrives pre-locked with a "Change" link (no re-choosing). Direct visit: dates first → site *suggests* rooms fitting dates + guest count. Details section appears only once dates + room are set (progressive disclosure).
2. **Review & pay** — everything on one card + payment preference: **Pay at check-in** / **Pay online** (link-by-email; Stripe slots in here at Milestone 3).
3. **Confirmed** — SVG checkmark that draws itself, booking reference (`AURA-XXXXX`), summary incl. payment method.
Extras: URL-param prefill, sessionStorage refresh-persistence, fake async submit with real loading state, guest-count changes auto-drop a too-small room.

### `/gallery` (redesigned after feedback)
`PageHero` → underline tabs (Everything / Rooms / The Water / Wellness / Around) with a **sliding gold indicator** (`layoutId`) → **structured editorial grid**: repeating 7-slot rhythm `[8-col feature + 4-col tall] → [4,4,4] → [4-col tall + 8-col feature]` with aspect ratios matched so every row aligns; uniform 4/3 on mobile → hover captions → **full-screen lightbox** (arrows, ← → Esc keys, counter, captions, scroll lock).

### `/contact` (redesigned after feedback)
`PageHero` ("Say hello.") → split layout: divided contact list (address, call/WhatsApp, email, front-desk hours) + "Getting here" | form in a bordered card, validated, animated success screen → full-width map, **grayscale until hover**.

### `not-found` 404
Dark, on-brand: "This path leads into the mist." + two exits.

### Global shell (every page)
- **Header** — Shintamani-inspired: home opens with **only the AURA logo, large, white, centered** over the hero; on scroll it shrinks into the navbar, turns brand green, and the nav + border + glass bg fade in *together* (border animates by color, so no leftover line). Pages with image heroes (`/`, `/rooms`, `/gallery`, `/contact`) get white header text until scrolled. Always sticky, never hides. Full-screen dark menu with staggered numbered links + contact footer.
- **Footer** — minimal dark: big serif wordmark, contact + nav columns, single tight © line.
- **SmoothScrollProvider** — Lenis ↔ GSAP ScrollTrigger sync, disabled for reduced-motion users.

---

## 6. Component Inventory

```
src/
├─ app/
│  ├─ layout.tsx            fonts, metadata, global shell
│  ├─ page.tsx              home composition
│  ├─ not-found.tsx         404
│  ├─ rooms/page.tsx        + rooms/[slug]/page.tsx
│  ├─ booking/page.tsx      (Suspense wrapper for URL params)
│  ├─ gallery/page.tsx
│  └─ contact/page.tsx
├─ components/
│  ├─ animations/reveal.tsx      Reveal + MaskedLines
│  ├─ animations/parallax.tsx    ParallaxY (GSAP scrub)
│  ├─ providers/smooth-scroll.tsx
│  ├─ ui/button.tsx              4 variants: solid/outline/light/ghost
│  ├─ layout/header.tsx · footer.tsx · page-hero.tsx
│  ├─ home/hero · booking-bar · welcome · rooms-preview ·
│  │       experiences · image-band · testimonials · closing-cta
│  ├─ rooms/rooms-list · room-gallery · reserve-card (+MobileReserveBar) · policies
│  ├─ booking/booking-flow · guest-form
│  ├─ gallery/gallery-grid
│  └─ contact/contact-form
└─ lib/
   ├─ utils.ts              cn()
   └─ data/rooms.ts         types + mock data + data-access functions
```

---

## 7. Animation & Technique Catalogue

| Technique | Where | How |
|---|---|---|
| Site-wide smooth scroll | everywhere | Lenis lerp 0.08, raf driven by GSAP ticker, `lagSmoothing(0)` |
| Scroll-scrubbed parallax | heroes, image bands, welcome, rooms list | GSAP `fromTo yPercent` with `scrub: true`; oversized (124–130%) images so drift never shows edges |
| Masked line reveal | all hero titles | lines in `overflow-hidden` wrappers, inner span `y:110%→0`, staggered 120ms. **Key lesson:** in-view detection must sit on the un-clipped parent — a fully masked element is never "in view" (variants propagation fixes it) |
| Ken Burns settle | home hero | scale 1.18→1.05 over 2.4s on entering view |
| Pinned scroll storytelling | Experiences | container = n×80vh, `sticky top-0` child, `useScroll` progress → index; images always mounted, opacity/scale swap only |
| Standard reveal | all sections | `Reveal` — fade+lift `whileInView`, once, -80px margin |
| Shared-layout indicator | gallery tabs | Framer `layoutId` — gold underline slides between tabs |
| Layout-animated filtering | gallery grid | `AnimatePresence` + `layout` on grid items |
| Height accordions | policies | `height: 0 ↔ "auto"` inside `overflow-hidden` |
| SVG draw-on | booking & contact success | `pathLength 0→1`, circle then check, staggered |
| Header choreography | global | scroll-state classes; border animates by *color* (transparent↔visible) so all pieces fade in sync |
| Micro-interactions | site-wide | photo zoom-in-frame, gold underline slide-ins, arrow nudges, focus glow on field underlines, spinner buttons |
| Motion discipline | site-wide | one easing curve, 150–300ms micro / 500–1000ms reveals, exits faster than entrances, transform+opacity only, reduced-motion respected |

---

## 8. UX & Conversion Decisions (from research)

- Book Now reachable in the first viewport of **every** page (header + sticky mobile bars)
- Booking flow ≤ 4 steps; dates → room → details → confirm; progressive disclosure
- Room pages show m², occupancy, bed, view + price with CTA visible without scrolling
- Live price transparency (rate × nights, "taxes included, breakfast included")
- "No payment yet / nothing charged" trust copy at every commitment point
- Date rules enforced: no past dates, checkout > check-in, live night count
- Guest-capacity logic: suggestions and selects respect `maxGuests`
- WhatsApp + click-to-call (Nepal market), front-desk hours, airport pickup note
- Visible labels on all fields, inline errors beside the field, semantic error color
- Copy rules (client requirement): no em dashes, no AI-filler phrasing, hotel-voice taglines

---

## 9. Backend Handoff Contract (for Milestone 2)

Swap points — **only these**, no component changes:
1. `lib/data/rooms.ts` → `getRooms()` / `getRoom(slug)` become Supabase queries (types stay).
2. `booking-flow.tsx` → `submitBooking()` becomes the real Server Action (insert into `bookings`, status `pending`; returns reference). Payment preference is already captured for Milestone 3 Stripe.
3. `contact-form.tsx` → `onSubmit` wires to email (Resend).
4. Unsplash URLs → Supabase Storage URLs (Milestone 5, one-line-per-image).
5. Room suggestions in booking step 1 → filter by *real availability* instead of capacity only (Milestone 2's exclusion-constraint work).

---

## 10. Known Limitations / Deliberately Fake

- Bookings, contact form, newsletter: no real persistence (by design for Phase 1)
- Native date inputs (custom range calendar is a Phase 2 polish candidate)
- About/Story page deferred (nav intentionally omits it)
- Placeholder photos, phone, address, policies — swap at Milestone 5
- Currency: USD mock prices (NPR/USD decision pending with client)
- Testimonials are invented placeholders — replace before launch
- Not yet done from the polish checklist: real-device Android test, full keyboard-only audit, Lighthouse run, cross-browser (Safari) pass

## 11. Quality Checks Performed

- `next build` passes: 0 type errors, 0 lint errors, 13/13 pages statically generated
- Issues found & fixed during the audit: an `any` type in booking state restore (now fully typed), ambiguous `duration-[1.2s]` class (→ `1200ms`), lucide icon prop typing (→ `LucideIcon` in 3 files)
- All routes curl-tested 200; bad slugs/URLs correctly 404
- All ~25 image URLs verified HTTP 200 before use
- Bundle: 87.3 kB shared JS; heaviest page 226 kB first load

## 12. Change Log (client-driven iterations)

1. Booking bar: full-width glass → compact widget → **solid white card, bottom-center**
2. Header: hide-on-scroll removed → always sticky; border-line desync fixed
3. **Shintamani-style logo intro** (big centered logo → settles into navbar); full-screen intro version tried and rejected
4. Hero image swapped; scrim strengthened for text legibility; scroll cue removed
5. Experiences: index rail removed, pacing tightened (80vh/item), images pre-mounted
6. Testimonials centered; footer minimalized (newsletter cut, tight © line)
7. Brand renamed SHADY → **AURA**; copy rules enforced site-wide
8. Rooms listing: icon-grid rows → magazine blocks + PageHero
9. Booking: 4-step wizard → one-page flow + summary sidebar + payment preference
10. Gallery: random masonry → structured editorial grid; Contact: boxed rows → divided list + card form; both unified under PageHero

---

*End of report. Next: polish pass (device/keyboard/Lighthouse audits) and About page, then hand to backend for Milestone 2.*
