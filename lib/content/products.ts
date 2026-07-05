import {
  Banknote,
  CreditCard,
  FileText,
  Landmark,
  Receipt,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type Product = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const products: Product[] = [
  {
    id: "checking",
    title: "Business Checking",
    description:
      "FDIC-insured accounts with no monthly fees, instant transfers, and real-time balance visibility.",
    icon: Landmark,
  },
  {
    id: "cards",
    title: "Corporate Cards",
    description:
      "Issue virtual and physical cards with custom spend limits, merchant locks, and receipt capture.",
    icon: CreditCard,
  },
  {
    id: "treasury",
    title: "Treasury",
    description:
      "Put idle cash to work with automated sweeps into high-yield accounts — no manual transfers required.",
    icon: Banknote,
  },
  {
    id: "bill-pay",
    title: "Bill Pay",
    description:
      "Pay vendors by ACH or wire, schedule recurring payments, and sync with your accounting software.",
    icon: Receipt,
  },
  {
    id: "invoicing",
    title: "Invoicing",
    description:
      "Create and send professional invoices, track payment status, and get paid faster with online links.",
    icon: FileText,
  },
  {
    id: "expense",
    title: "Expense Management",
    description:
      "Categorize transactions automatically, set approval workflows, and export clean reports for your team.",
    icon: Wallet,
  },
];
