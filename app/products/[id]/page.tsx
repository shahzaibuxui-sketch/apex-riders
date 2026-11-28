import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { products, getProductById } from "@/lib/products";
import { brand, whatsappLink } from "@/lib/brand";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) {
    return { title: "Product not found" };
  }
  return {
    title: product.name,
    description: `${product.shortDescription} ${product.material}. MOQ ${product.moq} pcs.`,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    // With dynamicParams=false this is unreachable, but keep it safe.
    return (
      <section className="bg-brand-cream">
        <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-bold uppercase">Product not found</h1>
          <Button asChild variant="secondary" className="mt-6">
            <Link href="/products">Back to products</Link>
          </Button>
        </div>
      </section>
    );
  }

  const quoteHref = `/contact?product=${encodeURIComponent(product.name)}`;
  const waHref = whatsappLink(
    `Hi ${brand.name}, I'd like to order ${product.name} (${product.category}).`
  );

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const specs: Array<[string, string]> = [
    ["Category", product.category],
    ["Material", product.material],
    ["Protection", product.protection],
    ["Sizes", product.sizes.join(", ")],
    ["Colors", product.colors.join(", ")],
    ["MOQ", `${product.moq} pcs per style`],
  ];

  return (
    <section className="bg-brand-cream">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 font-heading text-xs uppercase tracking-[0.12em] text-brand-ink/70 hover:text-brand-orange"
        >
          <ArrowLeft className="h-4 w-4" /> All products
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-brand-line">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          {/* Details */}
          <div>
            <p className="font-heading text-xs uppercase tracking-[0.16em] text-brand-orange">
              {product.category}
            </p>
            <h1 className="mt-3 font-heading text-4xl font-bold uppercase leading-[0.96] tracking-tight text-brand-ink sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-brand-ink/70">
              {product.shortDescription}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" showArrow>
                <Link href={quoteHref}>Request a Quote</Link>
              </Button>
              <Button asChild variant="whatsapp" size="lg">
                <a href={waHref} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4" /> Order on WhatsApp
                </a>
              </Button>
            </div>

            {/* Specs table */}
            <div className="mt-10 border-t border-brand-line">
              <h2 className="mt-6 font-heading text-sm uppercase tracking-[0.14em] text-brand-ink/60">
                Specifications
              </h2>
              <dl className="mt-4 divide-y divide-brand-line">
                {specs.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-3 gap-4 py-3">
                    <dt className="font-heading text-xs uppercase tracking-[0.1em] text-brand-ink/60">
                      {k}
                    </dt>
                    <dd className="col-span-2 text-sm text-brand-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-24">
            <SectionHeading eyebrow="More in this category" title="Related products" />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}