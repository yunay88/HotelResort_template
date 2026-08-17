"use client";

/* ============================================================
   ContactForm — validated with React Hook Form + Zod, fake
   submit with loading state and an animated success screen.
   The backend wires the submit function to email later.
   ============================================================ */

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().min(1, "Please tell us your name"),
  email: z.string().email("That email doesn't look right"),
  topic: z.string(),
  message: z.string().min(10, "A few more words would help us help you"),
});

type FormData = z.infer<typeof schema>;

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { topic: "A booking" },
  });

  async function onSubmit() {
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200)); // fake send
    setSending(false);
    setSent(true);
  }

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="border border-border bg-card p-10 text-center"
      >
        <motion.svg viewBox="0 0 52 52" className="mx-auto h-16 w-16" aria-hidden>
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
        <h2 className="mt-6 font-serif text-2xl">Message sent.</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          We read everything and reply the same day.
        </p>
        <button
          onClick={() => {
            reset();
            setSent(false);
          }}
          className="mt-6 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-accent underline-offset-4 hover:underline"
        >
          Send another
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Your name" error={errors.name?.message}>
          <input
            type="text"
            className="w-full bg-transparent py-1 text-sm focus:outline-none"
            {...register("name")}
          />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input
            type="email"
            className="w-full bg-transparent py-1 text-sm focus:outline-none"
            {...register("email")}
          />
        </Field>
      </div>

      <div className="mt-6">
        <Field label="What is it about?" error={errors.topic?.message}>
          <select
            className="w-full bg-transparent py-1 text-sm [color-scheme:light] focus:outline-none"
            {...register("topic")}
          >
            {["A booking", "An event or wedding", "Press", "Something else"].map(
              (t) => (
                <option key={t}>{t}</option>
              )
            )}
          </select>
        </Field>
      </div>

      <div className="mt-6">
        <Field label="Your message" error={errors.message?.message}>
          <textarea
            rows={5}
            placeholder="Tell us what you have in mind..."
            className="w-full resize-none bg-transparent py-1 text-sm placeholder:text-muted-foreground/50 focus:outline-none"
            {...register("message")}
          />
        </Field>
      </div>

      <div className="mt-8">
        <Button type="submit" disabled={sending}>
          {sending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending
            </>
          ) : (
            "Send message"
          )}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        className={cn(
          "block border-b pb-1 focus-within:border-accent",
          error ? "border-destructive" : "border-border"
        )}
      >
        <span className="mb-1.5 block text-[0.6875rem] uppercase tracking-[0.22em] text-muted-foreground">
          {label}
        </span>
        {children}
      </label>
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}