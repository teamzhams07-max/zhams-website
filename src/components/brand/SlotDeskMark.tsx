import { cn } from "@/lib/cn";

/**
 * Z-SlotDesk mark: a booking ticket in the Z-Hams facet language.
 * Coral ticket with the logo's cut corner and side notches, a grid of slots,
 * one booked in gold, and a code bar. Same drawing as public/images/products/z-slotdesk-mark.svg.
 */
export function SlotDeskMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("h-12 w-12", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path
        d="M4 10H50L58 18V27A5 5 0 0 0 58 37V54H4V37A5 5 0 0 0 4 27Z"
        fill="var(--color-coral)"
        stroke="var(--color-ink)"
        strokeWidth="3"
        strokeLinejoin="miter"
      />
      {/* Slot grid: two rows of three, the middle top one booked */}
      {[13, 27, 41].map((x) =>
        [19, 31].map((y) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="10"
            height="8"
            fill={x === 27 && y === 19 ? "var(--color-gold)" : "var(--color-paper)"}
            stroke="var(--color-ink)"
            strokeWidth="2"
          />
        )),
      )}
      <path d="M29.8 23.3 31.7 25.1 34.5 21.7" fill="none" stroke="var(--color-ink)" strokeWidth="1.8" strokeLinecap="square" />
      {/* Booking code bar */}
      <rect x="13" y="45" width="24" height="3.5" fill="var(--color-ink)" />
      <rect x="40" y="45" width="11" height="3.5" fill="var(--color-ink)" opacity="0.35" />
    </svg>
  );
}

/** Mark plus wordmark, for product headers */
export function SlotDeskLogo({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <SlotDeskMark className={size === "lg" ? "h-16 w-16 md:h-20 md:w-20" : "h-11 w-11"} />
      <span className={cn("display whitespace-nowrap", size === "lg" ? "text-[clamp(2rem,4vw,3.25rem)]" : "text-2xl")}>
        Z-Slot<span className="text-coral">Desk</span>
      </span>
    </span>
  );
}
