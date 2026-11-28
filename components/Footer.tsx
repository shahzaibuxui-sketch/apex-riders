import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { brand } from "@/lib/brand";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-brand-ink text-brand-cream">
      {/* Big closing call to action band */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-end gap-10 md:grid-cols-[1fr_auto]">
            <div>
              <p className="font-heading text-sm uppercase tracking-[0.12em] text-brand-orange">
                Start a production run
              </p>
              <h2 className="mt-4 font-heading text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
                Let&apos;s build your<br />next gear line.
              </h2>
              <p className="mt-6 max-w-xl text-base text-brand-cream/70">
                Tell us your target market, quantities and timeline. We&apos;ll come back
                with samples, pricing and a production plan.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="primaryOnDark" size="lg" showArrow>
                <Link href="/contact">Request a Quote</Link>
              </Button>
              <Button asChild variant="inverse" size="lg">
                <Link href="/products">Browse Catalog</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer columns */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="min-w-0">
            <p className="font-heading text-xl font-bold uppercase tracking-widest">
              {brand.name}
            </p>
            <p className="mt-3 max-w-xs text-sm text-brand-cream/60">
              {brand.tagline}
            </p>
          </div>

          <div className="min-w-0">
            <p className="font-heading text-xs uppercase tracking-[0.14em] text-brand-cream/50">
              Explore
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/" className="hover:text-brand-orange">Home</Link></li>
              <li><Link href="/products" className="hover:text-brand-orange">Products</Link></li>
              <li><Link href="/about" className="hover:text-brand-orange">About</Link></li>
              <li><Link href="/contact" className="hover:text-brand-orange">Contact</Link></li>
            </ul>
          </div>

          <div className="min-w-0">
            <p className="font-heading text-xs uppercase tracking-[0.14em] text-brand-cream/50">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <a
                  href={`mailto:${brand.email}`}
                  className="min-w-0 break-all hover:text-brand-orange"
                >
                  {brand.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <span className="min-w-0 text-brand-cream/70">{brand.address}</span>
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <p className="font-heading text-xs uppercase tracking-[0.14em] text-brand-cream/50">
              Follow
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href={brand.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-brand-orange"
                >
                  Instagram
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={brand.social.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-brand-orange"
                >
                  Facebook
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-brand-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <p>Designed and manufactured for riders.</p>
        </div>
      </div>
    </footer>
  );
}