import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import QuoteForm from "@/components/QuoteForm";
import { Button } from "@/components/ui/button";
import { brand, whatsappLink } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a quote, order samples or ask about OEM and private label production.",
};

export default function ContactPage() {
  const waHref = whatsappLink(
    `Hi ${brand.name}, I'd like to talk about a production order.`
  );

  return (
    <section className="bg-brand-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Contact"
          title="Talk to us about your run"
          description="Tell us about your market and quantities. We'll reply within one business day."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[3fr_2fr]">
          <div>
            <Suspense
              fallback={
                <div className="h-96 animate-pulse rounded-[3px] border border-brand-line bg-brand-cream" />
              }
            >
              <QuoteForm />
            </Suspense>
          </div>

          <aside className="space-y-8">
            <div className="border-l-2 border-brand-orange pl-5">
              <p className="font-heading text-xs uppercase tracking-[0.14em] text-brand-ink/60">
                Email
              </p>
              <a
                href={`mailto:${brand.email}`}
                className="mt-1 inline-flex items-center gap-2 text-base font-medium text-brand-ink hover:text-brand-orange"
              >
                <Mail className="h-4 w-4" /> {brand.email}
              </a>
            </div>

            <div className="border-l-2 border-brand-orange pl-5">
              <p className="font-heading text-xs uppercase tracking-[0.14em] text-brand-ink/60">
                WhatsApp
              </p>
              <Button asChild variant="whatsapp" size="sm" className="mt-2">
                <a href={waHref} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4" /> Chat now
                </a>
              </Button>
            </div>

            <div className="border-l-2 border-brand-orange pl-5">
              <p className="font-heading text-xs uppercase tracking-[0.14em] text-brand-ink/60">
                Address
              </p>
              <p className="mt-1 flex items-start gap-2 text-sm text-brand-ink/80">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                {brand.address}
              </p>
            </div>

            <div className="border-l-2 border-brand-orange pl-5">
              <p className="font-heading text-xs uppercase tracking-[0.14em] text-brand-ink/60">
                Response time
              </p>
              <p className="mt-1 text-sm text-brand-ink/80">
                Usually within 1 business day.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}