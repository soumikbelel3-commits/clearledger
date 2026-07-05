import { Lock, Plug, Users, Zap, type LucideIcon } from "lucide-react";

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const features: Feature[] = [
  {
    title: "Lightning fast",
    description: "Open an account in 10 minutes. Send wires in seconds, not days.",
    icon: Zap,
  },
  {
    title: "Bank-grade security",
    description: "FDIC insured, SOC 2 compliant, and built with encryption at every layer.",
    icon: Lock,
  },
  {
    title: "Seamless integrations",
    description: "Connect QuickBooks, Stripe, Xero, and 50+ tools your team already uses.",
    icon: Plug,
  },
  {
    title: "Team controls",
    description: "Role-based permissions, approval workflows, and spend limits for every card.",
    icon: Users,
  },
];

export const testimonials = [
  {
    quote:
      "ClearLedger replaced three separate tools for us. Our finance team saves hours every week.",
    author: "Sarah Mitchell",
    role: "CFO, Horizon Labs",
  },
];

export const trustedLogos = [
  "Horizon Labs",
  "NovaTech",
  "Skyline Systems",
  "Vertex AI",
  "Pulse Health",
  "Arcadia",
];
