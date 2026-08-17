import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { property } from "@/lib/data/rooms";

/* ============================================================
   Footer — dark, quiet, minimal.
   Wordmark, contact, nav, one thin bottom line. Nothing else.
   ============================================================ */

const footerNav = [
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "Experiences", href: "/#experiences" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
  { label: "Book Your Stay", href: "/booking" },
];

export function Footer() {
  return (
    <footer className="bg-dark text-dark-foreground">
      <div className="h-px w-full bg-accent/40" />
      <div className="container pb-8 pt-16 md:pt-20">
        {/* Wordmark */}
        <p className="font-serif text-[clamp(2.5rem,7vw,5rem)] leading-none tracking-[0.2em] text-dark-foreground/90">
          AURA
        </p>
        <p className="mt-3 text-eyebrow uppercase tracking-[0.22em] text-accent">
          {property.tagline}, Pokhara
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {/* Contact */}
          <div className="space-y-3 text-sm leading-relaxed text-dark-foreground/70">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {property.address}
            </p>
            <a
              href={`tel:${property.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 transition-colors hover:text-accent"
            >
              <Phone className="h-4 w-4 shrink-0 text-accent" />
              {property.phone}
            </a>
            <a
              href={`mailto:${property.email}`}
              className="flex items-center gap-3 transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4 shrink-0 text-accent" />
              {property.email}
            </a>
          </div>

          {/* Nav */}
          <nav className="flex flex-col gap-2.5 text-sm md:items-end">
            {footerNav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="w-fit text-dark-foreground/70 transition-colors duration-300 hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom line — single, tight */}
        <div className="mt-12 border-t border-dark-foreground/15 pt-5 text-xs text-dark-foreground/50">
          © {new Date().getFullYear()} {property.name} {property.tagline}, Pokhara
        </div>
      </div>
    </footer>
  );
}