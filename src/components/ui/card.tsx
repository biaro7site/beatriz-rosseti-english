import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-[2rem] border border-[--border] bg-white/88 p-6 shadow-[0_18px_60px_-42px_rgba(17,24,39,0.45)] backdrop-blur-sm",
        className,
      )}
    >
      {children}
    </div>
  );
}
