"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { products, categories, type ProductCategory } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import StaggerGrid, { StaggerItem } from "@/components/StaggerGrid";
import { cn } from "@/lib/utils";

type Filter = "All" | ProductCategory;
const filters: Filter[] = ["All", ...categories];

export default function ProductGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesFilter = filter === "All" || p.category === filter;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  const staggerKey = `${filter}|${query}`;

  return (
    <div>
      <div className="border-b border-brand-line pb-6">
        {/* Category chips: single row, horizontal scroll on overflow */}
        <div className="flex flex-nowrap gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {filters.map((f) => {
            const active = f === filter;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={cn(
                  "shrink-0 whitespace-nowrap rounded-[3px] border-2 px-4 py-2 font-heading text-xs uppercase tracking-[0.08em] transition-colors duration-200",
                  active
                    ? "border-brand-ink bg-brand-ink text-brand-cream"
                    : "border-brand-line bg-transparent text-brand-ink hover:border-brand-ink"
                )}
                aria-pressed={active}
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* Search on its own row below */}
        <label className="relative mt-4 block w-full md:max-w-sm">
          <span className="sr-only">Search products</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-ink/50" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, material…"
            className="h-11 w-full rounded-[3px] border-2 border-brand-line bg-brand-cream pl-9 pr-3 text-sm text-brand-ink placeholder:text-brand-ink/40 focus:border-brand-ink focus:outline-none"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="py-20 text-center font-heading text-lg uppercase tracking-widest text-brand-ink/50">
          No products match this filter.
        </p>
      ) : (
        <AnimatePresence mode="wait">
          <StaggerGrid
            key={staggerKey}
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((p) => (
              <StaggerItem key={p.id}>
                <ProductCard product={p} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </AnimatePresence>
      )}
    </div>
  );
}