import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ProductGrid from "@/components/ProductGrid";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse the full Apex Riders catalog: leather suits, textile suits, jackets and gloves.",
};

export default function ProductsPage() {
  return (
    <section className="bg-brand-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Catalog"
          title="Full product range"
          description="Filter by category or search by name and material. Every style is available for OEM and private label production."
        />
        <div className="mt-12">
          <ProductGrid />
        </div>
      </div>
    </section>
  );
}