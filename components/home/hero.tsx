"use client";

import { useState } from "react";
import { brand } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function EmailCta({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <p className="text-sm font-medium text-primary">
        Thanks — we&apos;ll be in touch shortly.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col items-center gap-3 sm:flex-row ${className ?? ""}`}
    >
      <div className="flex w-full max-w-md items-center rounded-full border border-border bg-white p-1 shadow-sm">
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border-0 shadow-none focus-visible:ring-0"
          required
        />
        <Button type="submit" size="sm" className="shrink-0">
          Open Account
        </Button>
      </div>
      <Button type="button" variant="secondary" size="sm">
        Contact Sales
      </Button>
    </form>
  );
}

export function Hero() {
  return (
    <section className="hero-gradient px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          {brand.tagline}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
          {brand.description}
        </p>
        <div className="mt-10 flex justify-center">
          <EmailCta />
        </div>
      </div>
    </section>
  );
}
