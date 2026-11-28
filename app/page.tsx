import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Factory,
  Boxes,
  Globe2,
  PencilRuler,
  FlaskConical,
  Cog,
  Truck,
  ArrowUpRight,
} from "lucide-react";
import HeroScroll from "@/components/HeroScroll";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import Accordion, { type AccordionItem } from "@/components/Accordion";
import { Button } from "@/components/ui/button";
import { featuredProducts, categories } from "@/lib/products";
import StaggerGrid, { StaggerItem } from "@/components/StaggerGrid";

export const metadata: Metadata = {
  title: "Apex Riders — Rider gear built for the long haul",
  description:
    "Leather and textile suits, jackets and gloves made for riders who ask more. OEM and private label production with low MOQs.",
};

const stats = [
  { icon: Factory, label: "OEM available", note: "Your brand, our build" },
  { icon: Boxes, label: "Low MOQ", note: "From 15 pcs per style" },
  { icon: Globe2, label: "Export experience", note: "Shipping worldwide" },
];

const steps = [
  {
    icon: PencilRuler,
    title: "Design",
    text: "Share sketches or references. We confirm materials and fit.",
  },
  {
    icon: FlaskConical,
    title: "Sample",
    text: "We build a pre-production sample for your approval.",
  },
  {
    icon: Cog,
    title: "Production",
    text: "Full run manufactured with QC checks along the way.",
  },
  {
    icon: Truck,
    title: "Shipping",
    text: "Packed, documented and sent to your door.",
  },
];

const faq: AccordionItem[] = [
  {
    question: "What is the minimum order quantity?",
    answer:
      "MOQs start at 15 pieces per style for leather suits, 25 for textile suits, 30 for jackets and 50 for gloves. Mixed sizes count toward the same style.",
  },
  {
    question: "Can you produce under our own brand?",
    answer:
      "Yes. We offer OEM and private label production — your labels, hangtags and packaging. Design files are reviewed before sampling.",
  },
  {
    question: "How long does production take?",
    answer:
      "Typical lead time is 35–55 days after sample approval, depending on style complexity and quantity. Shipping time is quoted separately.",
  },
  {
    question: "Do you ship worldwide?",
    answer:
      "Yes. We ship internationally by air and sea and can work with your freight forwarder or recommend one.",
  },
];

// Category tiles: uneven widths on desktop, equal heights.
const categoryTiles: {
  category: (typeof categories)[number];
  image: string;
  span: string;
}[] = [
  {
    category: "Leather Suits",
    image: "/images/product-1.jpg",
    span: "lg:col-span-2",
  },
  {
    category: "Textile Suits",
    image: "/images/product-4.jpg",
    span: "lg:col-span-1",
  },
  {
    category: "Jackets",
    image: "/images/product-7.jpg",
    span: "lg:col-span-1",
  },
  {
    category: "Gloves",
    image: "/images/product-10.jpg",
    span: "lg:col-span-2",
  },
];

export default function HomePage() {
  const lead = featuredProducts[0];
  const small = featuredProducts.slice(1, 3);

  return (
    <>
      <HeroScroll />

      {/* Stats strip */}
      <section className="border-y border-brand-line bg-brand-cream">
        <div className="mx-auto grid max-w-7xl gap-px bg-brand-line sm:grid-cols-3">
          {stats.map(({ icon: Icon, label, note }) => (
            <div
              key={label}
              className="flex items-center gap-4 bg-brand-cream px-6 py-8"
            >
              <Icon
                className="h-8 w-8 shrink-0 text-brand-orange"
                aria-hidden="true"
              />
              <div>
                <p className="font-heading text-lg font-semibold uppercase tracking-[0.04em] text-brand-ink">
                  {label}
                </p>
                <p className="text-sm text-brand-ink/60">{note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured: 1 large left + 2 small stacked right */}
      <section className="bg-brand-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Featured"
                title="The gear riders ask for most"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Button asChild variant="secondary" showArrow>
                <Link href="/products">View all products</Link>
              </Button>
            </Reveal>
          </div>

          <StaggerGrid className="mt-12 grid gap-6 lg:grid-cols-3 lg:grid-rows-2">
            {lead && (
              <StaggerItem className="lg:col-span-2 lg:row-span-2">
                <ProductCard product={lead} size="lead" />
              </StaggerItem>
            )}
            {small.map((p) => (
              <StaggerItem key={p.id}>
                <ProductCard product={p} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Shop by category — white image + black label strip */}
      <section className="bg-brand-ink text-brand-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Shop by category"
              title="Pick your line"
              tone="dark"
            />
          </Reveal>

          <StaggerGrid className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categoryTiles.map(({ category, image, span }) => (
              <StaggerItem key={category} className={span}>
                <Link
                  href={`/products?category=${encodeURIComponent(category)}`}
                  className="group block border border-white/10"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                    <Image
                      src={image}
                      alt={category}
                      fill
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      className="object-contain p-6 transition-transform duration-[400ms] ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex items-center justify-between bg-brand-ink px-5 py-4 transition-colors duration-200 group-hover:bg-brand-orange">
                    <span className="font-heading text-lg font-bold uppercase tracking-[0.06em] text-brand-cream group-hover:text-brand-ink">
                      {category}
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-brand-orange group-hover:text-brand-ink"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-brand-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title="From sketch to shipping"
              description="A simple four-step process built around clear samples and firm timelines."
            />
          </Reveal>

          <StaggerGrid
            as="ol"
            stagger={0.1}
            className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          >
            {steps.map(({ icon: Icon, title, text }, i) => (
              <StaggerItem
                key={title}
                as="li"
                className="flex h-full flex-col border-t-2 border-brand-ink pt-6"
              >
                <span className="font-heading text-sm uppercase tracking-[0.16em] text-brand-orange">
                  Step {String(i + 1).padStart(2, "0")}
                </span>
                <Icon
                  className="mt-4 h-8 w-8 text-brand-ink"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-heading text-xl font-bold uppercase text-brand-ink">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink/70">
                  {text}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-brand-line bg-brand-cream">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <SectionHeading eyebrow="FAQ" title="Questions, answered" />
          </Reveal>
          <div className="mt-10">
            <Accordion items={faq} />
          </div>
        </div>
      </section>
    </>
  );
}
