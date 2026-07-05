import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { products } from "@/lib/content/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Business checking, corporate cards, treasury, bill pay, invoicing, and expense management — all in one platform.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Products"
        subtitle="A complete financial stack for your business — checking, cards, treasury, and more."
      />
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.id}
              id={product.id}
              className="scroll-mt-24 rounded-2xl border border-border p-6 transition-shadow hover:shadow-lg"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                <product.icon className="h-5 w-5 text-primary" />
              </div>
              <h2 className="mt-4 text-lg font-semibold">{product.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </p>
              <Link
                href="#"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                Learn more
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
