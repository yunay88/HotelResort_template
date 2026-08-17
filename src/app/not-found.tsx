import Link from "next/link";
import { Button } from "@/components/ui/button";

/* ============================================================
   404 — on-brand, quiet, points people home.
   ============================================================ */

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-dark px-5 text-center text-dark-foreground">
      <p className="eyebrow">404</p>
      <h1 className="mt-5 max-w-xl font-serif text-display-lg">
        This path leads into the mist.
      </h1>
      <p className="mt-5 max-w-md text-dark-foreground/70">
        The page you are looking for is not here. The lake, however, is
        exactly where we left it.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Button href="/" variant="light">
          Back to home
        </Button>
        <Link
          href="/rooms"
          className="inline-flex items-center px-8 py-4 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-dark-foreground/70 transition-colors hover:text-accent"
        >
          See the rooms
        </Link>
      </div>
    </main>
  );
}