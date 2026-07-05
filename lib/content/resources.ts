export type Resource = {
  id: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
};

export const featuredResources: Resource[] = [
  {
    id: "startup-banking",
    title: "The Complete Guide to Startup Banking",
    description:
      "Everything founders need to know about choosing a business bank, from incorporation to your Series A.",
    category: "Guide",
    readTime: "12 min read",
  },
  {
    id: "cash-management",
    title: "Cash Management Strategies for Growing Teams",
    description:
      "How to optimize your treasury, reduce idle cash drag, and maintain runway visibility.",
    category: "Guide",
    readTime: "8 min read",
  },
  {
    id: "expense-policy",
    title: "Building an Expense Policy That Actually Works",
    description:
      "A practical framework for setting spend limits, approval flows, and team accountability.",
    category: "Guide",
    readTime: "6 min read",
  },
];

export const helpTopics = [
  "How do I open a ClearLedger account?",
  "What documents do I need to apply?",
  "How do virtual cards work?",
  "Can I connect QuickBooks or Xero?",
  "How does Treasury earn yield?",
  "What are the wire transfer limits?",
  "How do I add team members?",
  "Is my money FDIC insured?",
];

export const blogPosts = [
  {
    title: "Why we built ClearLedger",
    date: "Mar 15, 2026",
    excerpt: "Our founders on reimagining business banking for the modern company.",
  },
  {
    title: "5 signs you've outgrown your bank",
    date: "Feb 28, 2026",
    excerpt: "When spreadsheets and manual transfers start costing you more than they save.",
  },
  {
    title: "Treasury automation 101",
    date: "Feb 10, 2026",
    excerpt: "How smart sweeps help you earn on idle cash without lifting a finger.",
  },
];
