"use client";

import { useEffect, useState } from "react";

export function LiveClock() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const formattedTime = time.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const formattedDate = time.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
  });

  return (
    <div className="inline-flex min-w-[92px] flex-col items-center justify-center rounded-[1.25rem] border border-white/12 bg-white/10 px-3 py-2 text-white/88 shadow-inner">
      <span className="text-[11px] font-medium tracking-[0.18em]">{formattedTime}</span>
      <span className="mt-0.5 text-[8px] tracking-[0.16em] text-white/60">{formattedDate}</span>
    </div>
  );
}
