/* ============================================================
   AURA — Mock data layer (Phase 1)
   These shapes mirror the future Supabase tables (Property,
   Room, RatePlan, Booking). When the backend arrives, only
   the functions at the bottom change — never the components.
   ============================================================ */

export type Property = {
  id: string;
  name: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  address: string;
};

export type Room = {
  id: string;
  propertyId: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  sizeSqm: number;
  maxGuests: number;
  bed: string;
  view: string;
  pricePerNight: number; // USD, mock
  amenities: string[];
  images: string[]; // [0] = cover
};

export const property: Property = {
  id: "prop_AURA_pokhara",
  name: "AURA",
  tagline: "Lakeside Resort & Spa",
  location: "Lakeside, Pokhara — Nepal",
  phone: "+977 61 000 000",
  email: "stay@AURAresort.com",
  address: "Phewa Lakeside, Pokhara 33700, Gandaki, Nepal",
};

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=65`;

export const rooms: Room[] = [
  {
    id: "room_lake_deluxe",
    propertyId: property.id,
    slug: "lake-view-deluxe",
    name: "Lake View Deluxe",
    tagline: "Wake to Phewa Lake at your window.",
    description:
      "A calm, light-filled room finished in oak and raw linen. Floor-to-ceiling glass frames the lake, and mornings begin with mist rising off the water. Understated, unhurried, quietly generous.",
    sizeSqm: 38,
    maxGuests: 2,
    bed: "King bed",
    view: "Phewa Lake",
    pricePerNight: 140,
    amenities: [
      "Lake-facing balcony",
      "Rain shower",
      "King bed",
      "Fast Wi-Fi",
      "Minibar",
      "Air conditioning",
    ],
    images: [
      img("photo-1590490360182-c33d57733427"),
      img("photo-1582719508461-905c673771fd"),
      img("photo-1560185893-a55cbc8c57e8"),
    ],
  },
  {
    id: "room_himalayan_suite",
    propertyId: property.id,
    slug: "himalayan-suite",
    name: "Himalayan Suite",
    tagline: "The Annapurnas, from your bed.",
    description:
      "Our signature suite. A private terrace looks straight at the Annapurna range, with a separate living space, a deep stone bath, and evening fires when the season turns. Made for slow mornings.",
    sizeSqm: 64,
    maxGuests: 3,
    bed: "King bed + daybed",
    view: "Annapurna range",
    pricePerNight: 260,
    amenities: [
      "Private terrace",
      "Mountain view",
      "Stone bathtub",
      "Living area",
      "Espresso machine",
      "Butler service",
    ],
    images: [
      img("photo-1611892440504-42a792e24d32"),
      img("photo-1618773928121-c32242e63f39"),
      img("photo-1584132967334-10e028bd69f7"),
    ],
  },
  {
    id: "room_garden_villa",
    propertyId: property.id,
    slug: "garden-villa",
    name: "Garden Pool Villa",
    tagline: "Your own pool, wrapped in green.",
    description:
      "A standalone villa behind a private garden wall. Plunge pool, outdoor rain shower, and a shaded veranda for long afternoons. The most private stay on the property.",
    sizeSqm: 82,
    maxGuests: 4,
    bed: "King bed + twin room",
    view: "Private garden",
    pricePerNight: 380,
    amenities: [
      "Private plunge pool",
      "Outdoor shower",
      "Garden veranda",
      "Two bedrooms",
      "Dining pavilion",
      "In-villa breakfast",
    ],
    images: [
      img("photo-1602002418082-a4443e081dd1"),
      img("photo-1631049307264-da0ec9d70304"),
      img("photo-1540541338287-41700207dee6"),
    ],
  },
  {
    id: "room_courtyard",
    propertyId: property.id,
    slug: "courtyard-room",
    name: "Courtyard Room",
    tagline: "Quiet comfort around a stone courtyard.",
    description:
      "Our most approachable room, arranged around the old stone courtyard. Warm timber, soft light, and everything essential done properly. Proof that calm doesn't need a corner suite.",
    sizeSqm: 28,
    maxGuests: 2,
    bed: "Queen bed",
    view: "Courtyard",
    pricePerNight: 90,
    amenities: [
      "Courtyard view",
      "Queen bed",
      "Rain shower",
      "Fast Wi-Fi",
      "Reading nook",
      "Air conditioning",
    ],
    images: [
      img("photo-1631049307264-da0ec9d70304"),
      img("photo-1598928506311-c55ded91a20c"),
      img("photo-1587985064135-0366536eab42"),
    ],
  },
];

/* ---- Shared site imagery (hero, sections, gallery) ---- */
export const siteImages = {
  hero: img("photo-1470770841072-f978cf4d019e", 1920),
  welcomeA: img("photo-1571003123894-1f0594d2b5d9", 1000),
  welcomeB: img("photo-1544735716-392fe2489ffa", 700),
  pool: img("photo-1551882547-ff40c63fe5fa", 1600),
  dining: img("photo-1414235077428-338989a2e8c0", 1400),
  spa: img("photo-1540555700478-4be289fbecef", 1400),
  mountains: img("photo-1506905925346-21bda4d32df4", 1600),
  resort: img("photo-1520250497591-112f2f40a3f4", 1600),
  lakeBand: img("photo-1445019980597-93fa8acb246c", 1600),
};

/* ---- Data access (swap these for Supabase later) ---- */
export function getRooms(): Room[] {
  return rooms;
}

export function getRoom(slug: string): Room | undefined {
  return rooms.find((r) => r.slug === slug);
}