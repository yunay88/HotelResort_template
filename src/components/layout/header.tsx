"use client";

/* ============================================================
   Header — Shintamani-style.
   At the top of the home page only the logo shows, larger,
   centered over the hero. On scroll it shrinks into the
   normal navbar and the nav items fade in with a glass bg.
   Pages with dark image heroes (home, rooms) get white
   header text until scrolled.
   ============================================================ */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { property } from "@/lib/data/rooms";

const navLeft = [
  { label: "Rooms", href: "/rooms" },
  { label: "Experiences", href: "/#experiences" },
];
const navRight = [
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];
const allNav = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Experiences", href: "/#experiences" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
  { label: "Book Your Stay", href: "/booking" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Home, at the top: logo only, bigger, white over the hero.
  const logoOnly = isHome && !scrolled;
  // Pages with a dark image hero: white header text until scrolled.
  const overDark =
    (isHome ||
      pathname === "/rooms" ||
      pathname === "/gallery" ||
      pathname === "/contact") &&
    !scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ease-smooth",
          scrolled
            ? "border-border/60 bg-background/90 backdrop-blur-md"
            : "border-transparent bg-transparent"
        )}
      >
        <div
          className={cn(
            "container grid items-center transition-all duration-500 ease-smooth",
            logoOnly ? "h-28" : "h-20",
            "grid-cols-[1fr_auto_1fr]",
            overDark ? "text-white" : "text-foreground"
          )}
        >
          {/* Left — desktop nav / mobile hamburger */}
          <div
            className={cn(
              "flex items-center gap-8 transition-opacity duration-500",
              logoOnly ? "pointer-events-none opacity-0" : "opacity-100"
            )}
          >
            <button
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="-ml-2 p-2 lg:hidden"
            >
              <Menu className="h-6 w-6" strokeWidth={1.5} />
            </button>
            <nav className="hidden items-center gap-8 lg:flex">
              {navLeft.map((item) => (
                <NavLink key={item.label} {...item} />
              ))}
            </nav>
          </div>

          {/* Center — wordmark: big at home top, settles on scroll */}
          <Link
            href="/"
            className={cn(
              "px-4 text-center font-serif tracking-[0.35em] transition-all duration-500 ease-smooth",
              logoOnly
                ? "text-4xl md:text-5xl"
                : overDark
                  ? "text-2xl"
                  : "text-2xl text-primary"
            )}
          >
            AURA
          </Link>

          {/* Right — nav + book */}
          <div
            className={cn(
              "flex items-center justify-end gap-8 transition-opacity duration-500",
              logoOnly ? "pointer-events-none opacity-0" : "opacity-100"
            )}
          >
            <nav className="hidden items-center gap-8 lg:flex">
              {navRight.map((item) => (
                <NavLink key={item.label} {...item} />
              ))}
            </nav>
            <Link
              href="/booking"
              className={cn(
                "hidden border px-6 py-3 text-[0.75rem] font-medium uppercase tracking-[0.18em] transition-all duration-300 ease-smooth sm:inline-block",
                overDark
                  ? "border-white/40 hover:bg-white hover:text-foreground"
                  : "border-foreground/25 hover:border-accent hover:text-accent"
              )}
            >
              Book Now
            </Link>
          </div>
        </div>
      </header>

      {/* ---------- Full-screen mobile/desktop menu ---------- */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] flex flex-col bg-dark text-dark-foreground"
          >
            <div className="container flex h-20 items-center justify-between">
              <span className="font-serif text-2xl tracking-[0.35em]">
                AURA
              </span>
              <button
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="-mr-2 p-2"
              >
                <X className="h-6 w-6" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="container flex flex-1 flex-col justify-center gap-2">
              {allNav.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.15 + i * 0.07,
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline gap-4 py-2"
                  >
                    <span className="text-eyebrow uppercase text-accent">
                      0{i + 1}
                    </span>
                    <span className="font-serif text-4xl transition-colors duration-300 group-hover:text-accent sm:text-5xl">
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="container flex flex-wrap items-center gap-6 pb-10 text-sm text-dark-foreground/70"
            >
              <a
                href={`tel:${property.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 hover:text-accent"
              >
                <Phone className="h-4 w-4" /> {property.phone}
              </a>
              <span>{property.location}</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="group relative text-[0.8125rem] font-medium uppercase tracking-[0.18em]"
    >
      {label}
      <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 ease-smooth group-hover:w-full" />
    </Link>
  );
}