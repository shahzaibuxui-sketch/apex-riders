import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  tone?: "dark" | "light";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  tone = "light",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "font-heading text-xs uppercase tracking-[0.16em]",
            isDark ? "text-brand-orange" : "text-brand-orange"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "mt-3 font-heading text-3xl font-bold uppercase leading-[1.02] tracking-tight sm:text-4xl lg:text-5xl",
          isDark ? "text-brand-cream" : "text-brand-ink"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            isDark ? "text-brand-cream/70" : "text-brand-ink/70"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}