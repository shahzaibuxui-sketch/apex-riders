"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  size?: "default" | "lead";
}

export default function ProductCard({ product, size = "default" }: ProductCardProps) {
  const isLead = size === "lead";

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group h-full"
    >
      <Link
        href={`/products/${product.id}`}
        className="flex h-full flex-col border border-brand-line bg-brand-cream"
      >
        {/* Fixed aspect + white bg so every card is the same height */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-white">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes={isLead ? "(min-width: 1024px) 40vw, 100vw" : "(min-width: 1024px) 30vw, 50vw"}
            className="object-contain p-4 transition-transform duration-[400ms] ease-out group-hover:scale-[1.04]"
          />
          {product.featured && (
            <span className="absolute left-3 top-3 bg-brand-orange px-2 py-1 font-heading text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-ink">
              Featured
            </span>
          )}
        </div>
        <div className={`flex flex-1 flex-col ${isLead ? "p-6" : "p-5"}`}>
          <p className="font-heading text-xs uppercase tracking-[0.15em] text-brand-orange">
            {product.category}
          </p>
          <div className="relative mt-2 inline-block">
            <h3
              className={`font-heading font-semibold uppercase tracking-tight text-brand-ink ${
                isLead ? "text-2xl" : "text-lg"
              }`}
            >
              {product.name}
            </h3>
            {/* Orange 2px line that grows under the title on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -bottom-1 h-[2px] origin-left scale-x-0 bg-brand-orange transition-transform duration-300 ease-out group-hover:scale-x-100"
            />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-brand-ink/70">
            {product.shortDescription}
          </p>
          <div className="mt-auto pt-4 text-xs uppercase tracking-[0.1em] text-brand-ink/60">
            MOQ {product.moq} pcs
          </div>
        </div>
      </Link>
    </motion.article>
  );
}