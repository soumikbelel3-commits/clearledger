export type TeamMember = {
  name: string;
  role: string;
  initials: string;
  color: string;
};

export const teamMembers: TeamMember[] = [
  { name: "Alex Rivera", role: "CEO & Co-founder", initials: "AR", color: "bg-blue-500" },
  { name: "Jordan Kim", role: "CTO & Co-founder", initials: "JK", color: "bg-violet-500" },
  { name: "Sam Patel", role: "Head of Product", initials: "SP", color: "bg-emerald-500" },
  { name: "Morgan Lee", role: "Head of Design", initials: "ML", color: "bg-amber-500" },
  { name: "Casey Wong", role: "Head of Finance", initials: "CW", color: "bg-rose-500" },
  { name: "Riley Chen", role: "Head of Engineering", initials: "RC", color: "bg-cyan-500" },
];

export const values = [
  {
    title: "Clarity first",
    description:
      "Finance should be transparent, not opaque. We build tools that make every dollar visible and every decision informed.",
  },
  {
    title: "Speed matters",
    description:
      "Your business moves fast. We eliminate the friction — from account opening to wire transfers — so you can focus on growth.",
  },
  {
    title: "Trust by design",
    description:
      "Security isn't a feature, it's the foundation. Every product decision starts with protecting your money and your data.",
  },
];

export const milestones = [
  { year: "2022", event: "ClearLedger founded in San Francisco" },
  { year: "2023", event: "Launched business checking and corporate cards" },
  { year: "2024", event: "Reached 10,000 business customers" },
  { year: "2025", event: "Introduced Treasury and automated sweeps" },
  { year: "2026", event: "Expanded to enterprise with ClearLedger Plus" },
];
