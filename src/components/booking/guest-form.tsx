"use client";

/* ============================================================
   GuestForm — the "Your details" section of the booking page.
   React Hook Form + Zod: visible labels, inline errors next
   to each field. Same setup the real checkout will use later.
   ============================================================ */

import { forwardRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const schema = z.object({
  firstName: z.string().min(1, "Please enter your first name"),
  lastName: z.string().min(1, "Please enter your last name"),
  email: z.string().email("That email doesn't look right"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  country: z.string().optional(),
  requests: z.string().optional(),
});

export type GuestDetails = z.infer<typeof schema>;

type Props = {
  defaultValues?: Partial<GuestDetails>;
  buttonLabel?: string;
  onSubmit: (data: GuestDetails) => void;
};

export function GuestForm({
  defaultValues,
  buttonLabel = "Continue",
  onSubmit,
}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<GuestDetails>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Input
          label="First name"
          error={errors.firstName?.message}
          {...register("firstName")}
        />
        <Input
          label="Last name"
          error={errors.lastName?.message}
          {...register("lastName")}
        />
        <Input
          label="Email"
          type="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <Input
          label="Phone"
          type="tel"
          error={errors.phone?.message}
          {...register("phone")}
        />
        <Input
          label="Country (optional)"
          error={errors.country?.message}
          {...register("country")}
        />
      </div>

      <label className="mt-6 block border-b border-border pb-1 focus-within:border-accent">
        <span className="mb-1.5 block text-[0.6875rem] uppercase tracking-[0.22em] text-muted-foreground">
          Special requests (optional)
        </span>
        <textarea
          rows={3}
          placeholder="Late arrival, allergies, a birthday..."
          className="w-full resize-none bg-transparent py-1 text-sm placeholder:text-muted-foreground/50 focus:outline-none"
          {...register("requests")}
        />
      </label>

      <div className="mt-8">
        <Button type="submit">{buttonLabel}</Button>
      </div>
    </form>
  );
}

/* Small labeled input with inline error */

type InputProps = {
  label: string;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, ...props },
  ref
) {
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
        <input
          ref={ref}
          className="w-full bg-transparent py-1 text-sm focus:outline-none"
          {...props}
        />
      </label>
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
});
