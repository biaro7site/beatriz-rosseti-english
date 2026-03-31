import * as React from "react";

import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "flex h-12 w-full rounded-2xl border border-[--border] bg-[--surface] px-4 text-sm text-[--foreground] outline-none transition placeholder:text-[--foreground-soft] focus:border-[--brand-600] focus:ring-4 focus:ring-[--ring]",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";
