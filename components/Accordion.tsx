"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  tone?: "light" | "dark";
}

export default function Accordion({ items, tone = "light" }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isDark = tone === "dark";

  return (
    <div className={cn("divide-y", isDark ? "divide-white/10" : "divide-brand-line")}>
      {items.map((item, i) => {
        const open = openIndex === i;
        const panelId = `acc-panel-${i}`;
        const buttonId = `acc-button-${i}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : i)}
                className={cn(
                  "flex w-full items-center justify-between gap-4 py-5 text-left font-heading text-base uppercase tracking-[0.04em] transition-colors duration-200",
                  isDark
                    ? "text-brand-cream hover:text-brand-orange"
                    : "text-brand-ink hover:text-brand-orange"
                )}
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 transition-transform duration-200",
                    open && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!open}
              className={cn(
                "pb-5 text-sm leading-relaxed",
                isDark ? "text-brand-cream/70" : "text-brand-ink/70"
              )}
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}