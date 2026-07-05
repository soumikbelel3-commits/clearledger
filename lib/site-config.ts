export const brand = {
  name: "ClearLedger",
  tagline: "Powerful banking. Simplified finances.",
  description:
    "Apply in 10 minutes for online business banking that transforms how you operate.",
  legalDisclaimer:
    "ClearLedger is a financial technology company, not a bank. Banking services provided through partner financial institutions; Member FDIC.",
} as const;

export type NavDropdownItem = {
  title: string;
  href: string;
  description?: string;
};

export type NavItem = {
  label: string;
  href?: string;
  items?: NavDropdownItem[];
};

export const mainNav: NavItem[] = [
  {
    label: "Products",
    items: [
      {
        title: "Business Checking",
        href: "/products#checking",
        description: "FDIC-insured accounts with no monthly fees",
      },
      {
        title: "Corporate Cards",
        href: "/products#cards",
        description: "Virtual and physical cards with spend controls",
      },
      {
        title: "Treasury",
        href: "/products#treasury",
        description: "Earn yield on idle cash automatically",
      },
      {
        title: "Bill Pay",
        href: "/products#bill-pay",
        description: "Pay vendors and schedule recurring payments",
      },
    ],
  },
  {
    label: "Solutions",
    items: [
      {
        title: "Startups",
        href: "/solutions#startups",
        description: "Banking built for fast-growing teams",
      },
      {
        title: "SMBs",
        href: "/solutions#smbs",
        description: "Scale operations without scaling complexity",
      },
      {
        title: "Enterprise",
        href: "/solutions#enterprise",
        description: "Advanced controls for large organizations",
      },
    ],
  },
  {
    label: "Resources",
    items: [
      {
        title: "Guides",
        href: "/resources#guides",
        description: "Best practices for business finance",
      },
      {
        title: "Help Center",
        href: "/resources#help",
        description: "Answers to common questions",
      },
      {
        title: "Blog",
        href: "/resources#blog",
        description: "Insights from the ClearLedger team",
      },
    ],
  },
  {
    label: "About",
    items: [
      {
        title: "Our Story",
        href: "/about#story",
        description: "How we're reimagining business banking",
      },
      {
        title: "Team",
        href: "/about#team",
        description: "Meet the people behind ClearLedger",
      },
      {
        title: "Careers",
        href: "/about#careers",
        description: "Join us in building the future of finance",
      },
    ],
  },
  { label: "Pricing", href: "/pricing" },
];

export const footerLinks = {
  products: [
    { label: "Business Checking", href: "/products#checking" },
    { label: "Corporate Cards", href: "/products#cards" },
    { label: "Treasury", href: "/products#treasury" },
    { label: "Bill Pay", href: "/products#bill-pay" },
    { label: "Invoicing", href: "/products#invoicing" },
  ],
  solutions: [
    { label: "Startups", href: "/solutions#startups" },
    { label: "SMBs", href: "/solutions#smbs" },
    { label: "Enterprise", href: "/solutions#enterprise" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Pricing", href: "/pricing" },
    { label: "Resources", href: "/resources" },
    { label: "Contact Sales", href: "/pricing#contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
} as const;
