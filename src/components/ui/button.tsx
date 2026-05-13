import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--ring] focus-visible:ring-offset-2 disabled:pointer-events-none ring-offset-background",
  {
    variants: {
      variant: {
        default:
          "bg-[--brand-700] px-5 py-3 text-white shadow-[0_18px_40px_-24px_rgba(17,24,39,0.7)] hover:-translate-y-0.5 hover:bg-[--brand-800] disabled:bg-[--brand-300] disabled:text-white disabled:shadow-none",
        secondary:
          "border border-[--brand-300] bg-[rgba(255,250,245,0.98)] px-5 py-3 text-[--foreground] shadow-[0_16px_36px_-28px_rgba(15,23,42,0.38)] backdrop-blur hover:-translate-y-0.5 hover:border-[--brand-400] hover:bg-[--brand-50] disabled:border-[--brand-200] disabled:bg-[rgba(255,250,245,0.92)] disabled:text-[--foreground-muted]",
        ghost: "px-3 py-2 text-[--foreground-muted] hover:text-[--foreground]",
      },
      size: {
        default: "h-11",
        lg: "h-12 px-6 text-sm",
        sm: "h-9 px-4 text-xs",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
