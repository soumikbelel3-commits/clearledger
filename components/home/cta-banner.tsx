import { EmailCta } from "@/components/home/hero";

export function CtaBanner() {
  return (
    <section className="hero-gradient px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">
          Ready to simplify your finances?
        </h2>
        <p className="mt-4 text-muted-foreground">
          Join thousands of businesses banking with ClearLedger. Open your
          account in minutes.
        </p>
        <div className="mt-8 flex justify-center">
          <EmailCta />
        </div>
      </div>
    </section>
  );
}
