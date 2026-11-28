import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "font-heading uppercase tracking-[0.06em] font-semibold",
    "rounded-[3px] transition-colors duration-200 ease-out",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-brand-cream",
    "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
    "min-h-11",
  ].join(" "),
  {
    variants: {
      variant: {
        // Primary on a light section: orange → near-black on hover
        default:
          "bg-[#E8501A] text-white border-2 border-[#E8501A] hover:bg-[#111111] hover:text-white hover:border-[#111111]",
        // Primary on a dark section: orange → cream on hover
        primaryOnDark:
          "bg-[#E8501A] text-white border-2 border-[#E8501A] hover:bg-[#F4F1EC] hover:text-[#111111] hover:border-[#F4F1EC]",
        secondary:
          "bg-transparent text-brand-ink border-2 border-brand-ink hover:bg-[#F4F1EC] hover:text-[#111111] hover:border-brand-ink",
        inverse:
          "bg-transparent text-brand-cream border-2 border-brand-cream hover:bg-[#F4F1EC] hover:text-[#111111] hover:border-[#F4F1EC]",
        ghost:
          "bg-transparent text-current border-2 border-transparent hover:bg-current/10",
        whatsapp:
          "bg-[#25D366] text-[#0b3b1d] border-2 border-[#25D366] hover:bg-[#1da851] hover:border-[#1da851] hover:text-white",
      },
      size: {
        default: "px-6 py-3 text-sm",
        sm: "px-4 py-2 text-xs min-h-10",
        lg: "px-8 py-4 text-base",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  showArrow?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, showArrow = false, children, ...props },
    ref
  ) => {
    const classes = cn(buttonVariants({ variant, size, className }), "group/btn");

    // Small arrow that slides right on hover
    const arrow = showArrow ? (
      <ArrowRight
        className="h-4 w-4 transition-transform duration-200 ease-out group-hover/btn:translate-x-1"
        aria-hidden="true"
      />
    ) : null;

    // When the button wraps a link, the classes go on the link itself
    // and the arrow is placed inside it, next to the link text.
    if (asChild) {
      return (
        <Slot className={classes} ref={ref as React.Ref<HTMLElement>} {...props}>
          <Slottable>{children}</Slottable>
          {arrow}
        </Slot>
      );
    }

    return (
      <button className={classes} ref={ref} {...props}>
        {children}
        {arrow}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };