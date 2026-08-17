import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { PageHero } from "@/components/layout/page-hero";
import { ContactForm } from "@/components/contact/contact-form";
import { property } from "@/lib/data/rooms";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Write, call or find us on the quiet side of Phewa Lake, Pokhara. The front desk answers from 6 am to 10 pm.",
};

const heroImage =
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=65";

export default function ContactPage() {
  return (
    <main>
      <PageHero
        image={heroImage}
        alt="A wooden boat crossing the lake in the early morning"
        eyebrow="Contact"
        title="Say hello."
      />

      <div className="container">
        <div className="grid gap-16 py-16 md:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          {/* ---- Left: ways to reach us ---- */}
          <div>
            <Reveal>
              <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
                A question, a special plan, or a hundred people for a wedding:
                write to us and a human answers. Usually within the hour.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 divide-y divide-border border-y border-border">
                <ContactRow icon={MapPin} title="Find us">
                  {property.address}
                </ContactRow>
                <ContactRow icon={Phone} title="Call or WhatsApp">
                  <a
                    href={`tel:${property.phone.replace(/\s/g, "")}`}
                    className="transition-colors hover:text-accent"
                  >
                    {property.phone}
                  </a>
                  <span className="mx-2 text-border">·</span>
                  <a
                    href="https://wa.me/97761000000"
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    WhatsApp
                  </a>
                </ContactRow>
                <ContactRow icon={Mail} title="Write">
                  <a
                    href={`mailto:${property.email}`}
                    className="transition-colors hover:text-accent"
                  >
                    {property.email}
                  </a>
                </ContactRow>
                <ContactRow icon={Clock} title="Front desk">
                  6:00 am to 10:00 pm, every day. After hours, the night
                  phone rings straight through to a person.
                </ContactRow>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10">
                <h2 className="font-serif text-2xl">Getting here</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  Fifteen minutes from Pokhara airport, five from central
                  Lakeside. Airport pickup is included for stays of two nights
                  or more. Coming by road from Kathmandu, allow six to eight
                  hours and ask us to have lunch ready.
                </p>
              </div>
            </Reveal>
          </div>

          {/* ---- Right: form in a quiet card ---- */}
          <div>
            <Reveal delay={0.1}>
              <div className="border border-border bg-card p-8 md:p-10">
                <p className="eyebrow">Write to us</p>
                <h2 className="mt-3 font-serif text-2xl">
                  We reply the same day.
                </h2>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* ---- Map, full width ---- */}
      <section className="h-[420px] w-full border-t border-border grayscale transition-all duration-700 hover:grayscale-0">
        <iframe
          title="AURA Resort on the map, Phewa Lake, Pokhara"
          src="https://www.google.com/maps?q=Phewa+Lake,+Pokhara,+Nepal&z=14&output=embed"
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </main>
  );
}

function ContactRow({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-5 py-6">
      <Icon className="mt-1 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
      <div>
        <h3 className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {title}
        </h3>
        <p className="mt-1.5 leading-relaxed">{children}</p>
      </div>
    </div>
  );
}