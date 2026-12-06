import { useEffect, useState } from "react";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    Math.floor(s / 86400),
    Math.floor((s % 86400) / 3600),
    Math.floor((s % 3600) / 60),
    s % 60,
  ];
}

export function Countdown({ hours = 50, size = "md" }: { hours?: number; size?: "sm" | "md" }) {
  const [end] = useState(() => Date.now() + hours * 3600 * 1000);
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const vals = now === null ? [0, 0, 0, 0] : parts(end - now);
  const labels = ["days", "hours", "minutes", "seconds"];
  const box = size === "sm" ? "h-5 min-w-6 px-1 text-[11px]" : "h-7 min-w-8 px-1.5 text-sm";
  return (
    <div className="flex items-center gap-1" role="timer" aria-label="Offer ends in">
      {vals.map((v, i) => (
        <span key={labels[i]} className="flex items-center gap-1">
          <span
            className={`${box} inline-flex items-center justify-center rounded-sm bg-sale font-bold tabular-nums text-sale-foreground`}
            aria-label={labels[i]}
          >
            {String(v).padStart(2, "0")}
          </span>
          {i < 3 && <span className="text-xs font-bold text-muted-foreground">:</span>}
        </span>
      ))}
    </div>
  );
}
