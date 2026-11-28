import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="bg-brand-ink text-brand-cream">
      <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center px-4 py-24 sm:px-6 lg:px-8">
        <p className="font-heading text-sm uppercase tracking-[0.16em] text-brand-orange">
          Error 404
        </p>
        <h1 className="mt-4 font-heading text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl">
          This road ends here
        </h1>
        <p className="mt-4 max-w-md text-base text-brand-cream/70">
          The page you were looking for doesn&apos;t exist. Head back to the catalog or
          get in touch.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="primaryOnDark" size="lg" showArrow>
            <Link href="/products">Browse products</Link>
          </Button>
          <Button asChild variant="inverse" size="lg">
            <Link href="/">Back home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}