export type Solution = {
  id: string;
  title: string;
  subtitle: string;
  painPoint: string;
  solution: string;
  features: string[];
};

export const solutions: Solution[] = [
  {
    id: "startups",
    title: "Startups",
    subtitle: "Move fast without financial friction",
    painPoint:
      "Early-stage teams need banking that keeps up with rapid hiring, fundraising, and product launches — not paperwork and phone calls.",
    solution:
      "ClearLedger gives startups a complete financial stack from day one: checking, cards, and treasury in a single dashboard.",
    features: [
      "Open an account in under 10 minutes",
      "Unlimited virtual cards for your team",
      "Integrations with Stripe, QuickBooks, and more",
      "Investor-ready financial reporting",
    ],
  },
  {
    id: "smbs",
    title: "SMBs",
    subtitle: "Scale operations without scaling complexity",
    painPoint:
      "Growing businesses juggle multiple tools for payments, expenses, and cash management — creating blind spots and manual work.",
    solution:
      "Consolidate your financial operations with ClearLedger's unified platform designed for teams of 10 to 500.",
    features: [
      "Multi-user access with role-based permissions",
      "Automated bill pay and invoice workflows",
      "Real-time cash flow dashboards",
      "Dedicated support from finance specialists",
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise",
    subtitle: "Advanced controls for complex organizations",
    painPoint:
      "Large organizations need granular oversight across subsidiaries, departments, and global operations without sacrificing speed.",
    solution:
      "ClearLedger Plus delivers enterprise-grade security, custom approval chains, and API access for your finance team.",
    features: [
      "Multi-entity account management",
      "Custom approval workflows and audit trails",
      "SSO and advanced security controls",
      "Dedicated account manager and SLA",
    ],
  },
];
