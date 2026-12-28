import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeTone = "blue" | "orange" | "solidOrange" | "neutral" | "dark";

const toneClasses: Record<BadgeTone, string> = {
  blue: "bg-brand-blue-tint text-brand-blue",
  orange: "bg-brand-orange-tint text-brand-orange-text border border-brand-orange/25",
  solidOrange: "bg-brand-orange text-white shadow-xs",
  neutral: "bg-surface-subtle text-text-secondary",
  dark: "bg-white/15 text-white border border-white/20",
};

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

export function Badge({ children, tone = "blue", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
