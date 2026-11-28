import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeCheck,
  Factory,
  Layers,
  PackageCheck,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "The Apex Riders story: a small, focused gear workshop built around OEM and private label production for riders.",
};

const oemSteps = [
  {
    title: "Brief",
    text: "Share references, target price and quantities. We confirm feasibility.",
  },
  {
    title: "Sample",
    text: "We produce a sample with your labels and trims for approval.",
  },
  {
    title: "Production",
    text: "Your approved sample becomes the reference for the full run.",
  },
  {
    title: "Delivery",
    text: "Packed with your branding and shipped on the agreed schedule.",
  },
];

const certifications = [
  { label: "CE Level 1", note: "Protection testing" },
  { label: "CE Level 2", note: "Protection testing" },
  { label: "ISO 9001", note: "Quality system" },
  { label: "OEKO-TEX", note: "Material safety" },
];

export default function AboutPage() {
  return (
    <>
      {/* Story */}
      <section className="bg-brand-ink text-brand-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="About Apex Riders"
              title="Gear for riders who ask more"
              description="We started as a small workshop focused on a single idea: rider gear should be built to be used, not just to look the part."
              tone="dark"
            />
          </Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <Reveal>
              <p className="text-base leading-relaxed text-brand-cream/80">
                Our range grew from leather suits to textile suits, jackets and gloves.
                Each piece is built around the same priorities: honest materials,
                proper protection and a fit that works in the real world.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base leading-relaxed text-brand-cream/80">
                Today we work with distributors, small brands and independent shops
                around the world. Most of our production is OEM and private label,
                which means the same standards you see in our catalog carry over into
                your own line.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Factory */}
      <section className="bg-brand-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:items-start">
            <Reveal>
              <SectionHeading
                eyebrow="The workshop"
                title="Small enough to care, set up to scale"
                description="Our production floor is arranged by process: cutting, sewing, hardware, QC. That keeps responsibility close to the work."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="grid gap-6 sm:grid-cols-2">
                <li className="flex gap-4">
                  <Factory className="h-6 w-6 shrink-0 text-brand-orange" aria-hidden="true" />
                  <div>
                    <p className="font-heading text-base font-semibold uppercase text-brand-ink">
                      In-house production
                    </p>
                    <p className="mt-1 text-sm text-brand-ink/70">
                      Cutting, sewing and finishing under one roof.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Layers className="h-6 w-6 shrink-0 text-brand-orange" aria-hidden="true" />
                  <div>
                    <p className="font-heading text-base font-semibold uppercase text-brand-ink">
                      Material partners
                    </p>
                    <p className="mt-1 text-sm text-brand-ink/70">
                      Long-standing relationships with leather and textile mills.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <PackageCheck className="h-6 w-6 shrink-0 text-brand-orange" aria-hidden="true" />
                  <div>
                    <p className="font-heading text-base font-semibold uppercase text-brand-ink">
                      QC at every stage
                    </p>
                    <p className="mt-1 text-sm text-brand-ink/70">
                      Inline and final checks on every production run.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <BadgeCheck className="h-6 w-6 shrink-0 text-brand-orange" aria-hidden="true" />
                  <div>
                    <p className="font-heading text-base font-semibold uppercase text-brand-ink">
                      Rider-tested
                    </p>
                    <p className="mt-1 text-sm text-brand-ink/70">
                      Styles are evaluated on the road before release.
                    </p>
                  </div>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OEM / private label steps */}
      <section className="bg-brand-ink text-brand-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="OEM & private label"
              title="Your brand, our build"
              description="Four steps from first email to delivered goods."
              tone="dark"
            />
          </Reveal>
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {oemSteps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <li className="border-t-2 border-brand-orange pt-6">
                  <span className="font-heading text-sm uppercase tracking-[0.16em] text-brand-orange">
                    Step {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-heading text-xl font-bold uppercase text-brand-cream">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-cream/70">
                    {s.text}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-brand-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Certifications"
              title="Testing and standards"
              description="Placeholder labels — swap in your actual certificates when available."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.06}>
                <div className="border border-brand-line p-6">
                  <p className="font-heading text-xl font-bold uppercase text-brand-ink">
                    {c.label}
                  </p>
                  <p className="mt-1 text-sm text-brand-ink/60">{c.note}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-16 flex flex-wrap gap-3">
              <Button asChild size="lg" showArrow>
                <Link href="/contact">Start a project</Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/products">See the range</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}