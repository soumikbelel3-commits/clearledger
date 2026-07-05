import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Guides, help articles, and insights to help you master business finance.",
};

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
