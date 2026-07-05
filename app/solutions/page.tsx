import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { solutions } from "@/lib/content/solutions";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Banking solutions for startups, SMBs, and enterprise teams — tailored to how you operate.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        title="Solutions"
        subtitle="Whether you're a two-person startup or a 500-person enterprise, ClearLedger scales with you."
      />
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-20">
          {solutions.map((solution) => (
            <div key={solution.id} id={solution.id} className="scroll-mt-24">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                {solution.title}
              </p>
              <h2 className="mt-2 text-2xl font-semibold">{solution.subtitle}</h2>
              <p className="mt-4 text-muted-foreground">{solution.painPoint}</p>
              <p className="mt-4 font-medium">{solution.solution}</p>
              <ul className="mt-6 space-y-3">
                {solution.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
