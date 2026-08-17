import Link from "next/link";
import { cn } from "@/lib/utils";

/* ============================================================
   Button — the one button used everywhere.
   variants: solid (primary green), outline, light (for use on
   dark/hero backgrounds), ghost (text-only links with arrow)
   ============================================================ */

type ButtonProps = {
  href?: string;
  variant?: "solid" | "outline" | "light" | "ghost";
  className?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const base =
  "inline-flex items-center justify-center gap-2 px-8 py-4 text-[0.8125rem] font-medium uppercase tracking-[0.18em] transition-all duration-300 ease-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50";

const variants = {
  solid:
    "bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground",
  outline:
    "border border-foreground/25 text-foreground hover:border-accent hover:text-accent",
  light:
    "border border-white/40 text-white backdrop-blur-sm hover:bg-white hover:text-foreground",
  ghost:
    "px-0 py-2 text-foreground underline-offset-8 hover:text-accent hover:underline",
};

export function Button({
  href,
  variant = "solid",
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}