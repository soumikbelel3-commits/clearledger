export type PricingTier = {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
};

export const pricingTiers: PricingTier[] = [
  {
    id: "essentials",
    name: "Essentials",
    price: "$0",
    period: "per month",
    description: "Everything you need to get started with business banking.",
    features: [
      "FDIC-insured business checking",
      "Unlimited ACH transfers",
      "5 virtual corporate cards",
      "Bill pay and invoicing",
      "QuickBooks & Xero integration",
      "Email support",
    ],
    cta: "Open Account",
  },
  {
    id: "plus",
    name: "Plus",
    price: "$35",
    period: "per month",
    description: "Advanced tools for growing teams that need more control.",
    features: [
      "Everything in Essentials",
      "Unlimited virtual and physical cards",
      "Treasury with automated sweeps",
      "Custom approval workflows",
      "Multi-user roles & permissions",
      "Priority support & dedicated manager",
      "API access",
    ],
    highlighted: true,
    cta: "Open Account",
  },
];

export const faqs = [
  {
    question: "Is there a minimum balance requirement?",
    answer:
      "No. ClearLedger Essentials has no minimum balance and no monthly fees. Plus is a flat $35/month regardless of your account balance.",
  },
  {
    question: "How long does it take to open an account?",
    answer:
      "Most businesses are approved within 10 minutes. You'll need your EIN, formation documents, and information about company owners.",
  },
  {
    question: "Can I switch from Essentials to Plus later?",
    answer:
      "Yes. You can upgrade to Plus at any time from your dashboard. Your account data and history carry over seamlessly.",
  },
  {
    question: "Are wire transfers included?",
    answer:
      "Domestic wires are $5 each on Essentials and free on Plus. International wires are available on both plans at competitive rates.",
  },
  {
    question: "Is my money FDIC insured?",
    answer:
      "Yes. Deposits are FDIC insured up to $250,000 per depositor through our partner financial institutions.",
  },
];
