import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { EmailCta } from "@/components/home/hero";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { pricingTiers, faqs } from "@/lib/content/pricing";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing. Start free with Essentials or upgrade to Plus for advanced features.",
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        title="Pricing"
        subtitle="Simple, transparent pricing. No hidden fees, no surprises."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2">
          {pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className={cn(
                "rounded-2xl border p-8",
                tier.highlighted
                  ? "border-primary shadow-lg shadow-primary/10"
                  : "border-border"
              )}
            >
              {tier.highlighted && (
                <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  Most popular
                </span>
              )}
              <h2 className="mt-4 text-xl font-semibold">{tier.name}</h2>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-4xl font-semibold">{tier.price}</span>
                <span className="text-sm text-muted-foreground">
                  {tier.period}
                </span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                {tier.description}
              </p>
              <Button
                className="mt-6 w-full"
                variant={tier.highlighted ? "default" : "outline"}
              >
                {tier.cta}
              </Button>
              <ul className="mt-8 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t bg-gray-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-center text-2xl font-semibold">
            Frequently asked questions
          </h2>
          <Accordion type="single" collapsible className="mt-8">
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.question} value={`item-${i}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-24 hero-gradient px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold">Get started today</h2>
          <p className="mt-4 text-muted-foreground">
            Open your ClearLedger account in minutes, or talk to our sales team
            about enterprise plans.
          </p>
          <div className="mt-8 flex justify-center">
            <EmailCta />
          </div>
        </div>
      </section>
    </>
  );
}
