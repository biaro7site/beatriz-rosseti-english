import * as React from "react";

import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex min-h-32 w-full rounded-[1.5rem] border border-[--border] bg-[--surface] px-4 py-3 text-sm text-[--foreground] outline-none transition placeholder:text-[--foreground-soft] focus:border-[--brand-600] focus:ring-4 focus:ring-[--ring]",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
