import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type EyebrowProps = {
  children: ReactNode;
  /** Optional reference shown before the label, e.g. an activity code "62011" or "01" */
  code?: string;
  tone?: "light" | "dark";
  className?: string;
};

/** Small mono label that introduces a section. A gold facet replaces the usual rule. */
export function Eyebrow({ children, code, tone = "light", className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-[0.8125rem] font-medium",
        tone === "light" ? "text-ink-soft" : "text-paper/75",
        className,
      )}
    >
      <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3 shrink-0">
        <polygon points="0,12 12,0 12,12" fill="var(--color-gold)" />
      </svg>
      {code ? <span className={tone === "light" ? "text-ink" : "text-paper"}>{code}</span> : null}
      <span>{children}</span>
    </p>
  );
}
