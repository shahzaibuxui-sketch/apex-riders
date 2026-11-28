"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

// Height of the sticky navbar in pixels. Change this if there is a gap or overlap.
const NAV_H = 98;

export default function HeroScroll() {
  const reduce = useReducedMotion();
  const targetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const [vw, vh] = useViewport();
  const stageH = Math.max(vh - NAV_H, 1);

  // Centered title fades out + moves up by 0.3.
  const titleY = useTransform(scrollYProgress, [0, 0.3], [0, -40]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  // Scroll hint fades out early.
  const hintOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  // Image fades in 0.2 -> 0.85.
  const imageOpacity = useTransform(scrollYProgress, [0.2, 0.85], [0, 1]);

  // Image expands from centered box -> full screen (100vw x 100vh).
  const width = useTransform(scrollYProgress, (p) => {
    const start = vw < 768 ? vw * 0.8 : vw * 0.4;
    const end = vw;
    return Math.min(start + p * (end - start), end);
  });
  const height = useTransform(scrollYProgress, (p) => {
    const start = vw < 768 ? stageH * 0.35 : stageH * 0.45;
    const end = stageH;
    return Math.min(start + p * (end - start), end);
  });
  const radius = useTransform(scrollYProgress, [0, 0.4], [6, 0]);

  // Bottom-left content over the full image: 0.8 -> 1.
  const contentOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0.8, 1], [20, 0]);
  const contentPointer = useTransform(scrollYProgress, (p) =>
    p >= 0.8 ? "auto" : "none",
  );

  if (reduce) {
    // Static fallback hero (no animation)
    return (
      <section className="bg-brand-ink text-brand-cream">
        <div className="relative min-h-[calc(100dvh-98px)] w-full overflow-hidden">
          <Image
            src="/images/hero.jpg"
            alt="Rider wearing Apex Riders gear"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_40%] brightness-110 contrast-105"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/15" />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[55%]"
            style={{
              background:
                "linear-gradient(to top, rgba(17,17,17,0.9) 0%, rgba(17,17,17,0.6) 30%, transparent 55%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/2"
            style={{
              background:
                "linear-gradient(to right, rgba(17,17,17,0.6) 0%, transparent 60%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-8 sm:px-12 sm:pb-12">
            <p
              className="max-w-xl font-body text-lg font-medium leading-relaxed text-[#F4F1EC] md:text-xl"
              style={{ textShadow: "0 2px 12px rgba(0,0,0,0.7)" }}
            >
              Motorbike suits, jackets and gloves. Made in Sialkot, exported worldwide.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button asChild variant="primaryOnDark" size="lg" showArrow>
                <Link href="/contact">Request a Quote</Link>
              </Button>
              <Button asChild variant="inverse" size="lg">
                <Link href="/products">Browse Catalog</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={targetRef}
      aria-label="Hero"
      className="relative bg-brand-ink text-brand-cream"
      style={{ height: "300vh" }}
    >
      {/* The stage sticks just below the navbar */}
      <div
        className="sticky flex w-full items-center justify-center overflow-hidden"
        style={{ top: NAV_H, height: `calc(100dvh - ${NAV_H}px)` }}
      >
        {/* Image: fades in 0.2 -> 0.85, expands to fill the whole stage. */}
        <motion.div
          style={{ width, height, borderRadius: radius, opacity: imageOpacity }}
          className="absolute inset-0 m-auto overflow-hidden"
        >
          <Image
            src="/images/hero.jpg"
            alt="Rider wearing Apex Riders gear"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_40%] brightness-110 contrast-105"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/15" />
        </motion.div>

        {/* Bottom-left content over the image (0.8 -> 1) */}
        <motion.div
          style={{
            opacity: contentOpacity,
            y: contentY,
            pointerEvents: contentPointer,
          }}
          className="absolute inset-0 z-20"
        >
          {/* Bottom-to-top dark gradient, only bottom 55% of the image */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[55%]"
            style={{
              background:
                "linear-gradient(to top, rgba(17,17,17,0.9) 0%, rgba(17,17,17,0.6) 30%, transparent 55%)",
            }}
          />
          {/* Left-to-right dark gradient on the bottom half */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/2"
            style={{
              background:
                "linear-gradient(to right, rgba(17,17,17,0.6) 0%, transparent 60%)",
            }}
          />

          {/* Text + buttons, pinned to the very bottom of the image */}
          <div className="absolute inset-x-0 bottom-0 px-6 pb-8 sm:px-12 sm:pb-12">
            <p
              className="max-w-xl font-body text-lg font-medium leading-relaxed text-[#F4F1EC] md:text-xl"
              style={{ textShadow: "0 2px 12px rgba(0,0,0,0.7)" }}
            >
              Motorbike suits, jackets and gloves. Made in Sialkot, exported worldwide.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button asChild variant="primaryOnDark" size="lg" showArrow>
                <Link href="/contact">Request a Quote</Link>
              </Button>
              <Button asChild variant="inverse" size="lg">
                <Link href="/products">Browse Catalog</Link>
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Centered title: fades out + moves up by 0.3. */}
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4"
        >
          <h1 className="text-center font-heading text-6xl font-bold uppercase leading-none tracking-tight sm:text-7xl lg:text-8xl xl:text-9xl">
            <span className="text-brand-cream">Apex</span>{" "}
            <span className="text-brand-orange">Riders</span>
          </h1>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="pointer-events-none absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 font-heading text-xs uppercase tracking-[0.18em] text-brand-cream/70"
        >
          <ArrowDown className="h-4 w-4" /> Scroll to explore
        </motion.div>
      </div>
    </section>
  );
}

// Small helper that tracks the viewport size
function useViewport() {
  const [size, setSize] = useState<[number, number]>([1200, 800]);
  useEffect(() => {
    const update = () => setSize([window.innerWidth, window.innerHeight]);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return size;
}