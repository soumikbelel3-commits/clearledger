import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { values, milestones, teamMembers } from "@/lib/content/team";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about ClearLedger's mission to make business banking simple, fast, and transparent.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About ClearLedger"
        subtitle="We're building the financial operating system for modern businesses."
      />

      <section id="story" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold">Our mission</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Business banking hasn&apos;t changed in decades. ClearLedger was
            founded to give founders and finance teams a modern alternative —
            one that&apos;s fast to set up, easy to use, and built for how
            companies actually operate today.
          </p>
        </div>
      </section>

      <section className="border-t bg-gray-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-semibold">Our values</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <h3 className="text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-2xl font-semibold">Our journey</h2>
          <div className="mt-12 space-y-6">
            {milestones.map((milestone) => (
              <div key={milestone.year} className="flex gap-6">
                <span className="w-16 shrink-0 text-sm font-semibold text-primary">
                  {milestone.year}
                </span>
                <p className="text-sm text-foreground/80">{milestone.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="scroll-mt-24 border-t bg-gray-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-semibold">Our team</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <div key={member.name} className="text-center">
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full text-lg font-semibold text-white ${member.color}`}
                >
                  {member.initials}
                </div>
                <h3 className="mt-4 font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="careers" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold">Join us</h2>
          <p className="mt-4 text-muted-foreground">
            We&apos;re always looking for talented people who want to reshape
            business banking. Check back soon for open roles.
          </p>
        </div>
      </section>
    </>
  );
}
