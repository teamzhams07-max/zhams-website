import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { BrowserFrame, PanelFrame, PhoneFrame } from "./Frames";

// Small looping product scenes, one per service. Decorative: the copy beside them carries the meaning.
// All motion stops under prefers-reduced-motion (globals.css), leaving a finished still frame.

/** 62011: an app on a phone, with its release log ticking beside it */
export function BuildScene({ className }: { className?: string }) {
  const log = [
    { mark: "✓", text: "api  · deployed to staging" },
    { mark: "✓", text: "ios  · build 1.4.2 passed" },
    { mark: "✓", text: "android · build 1.4.2 passed" },
    { mark: "→", text: "sprint 6 demo · Friday 4 pm" },
  ];
  return (
    <div aria-hidden="true" className={cn("relative flex items-end gap-4", className)}>
      <PhoneFrame className="h-72 w-36 shrink-0 sm:h-80 sm:w-40">
        <div className="px-3 pt-9">
          <p className="text-[0.625rem] font-semibold text-ink-soft">Today</p>
          <p className="heading text-sm">Appointments</p>
          <div className="mt-3 space-y-2">
            {[
              ["09:30", "Follow-up", "bg-coral"],
              ["11:00", "New patient", "bg-gold"],
              ["14:15", "Lab review", "bg-violet"],
            ].map(([time, label, color]) => (
              <div key={time} className="flex items-center gap-2 border-2 border-ink p-1.5">
                <span className={cn("h-6 w-1.5", color)} />
                <span>
                  <span className="block font-mono text-[0.5625rem] text-ink-soft">{time}</span>
                  <span className="block text-[0.6875rem] font-semibold leading-tight">{label}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-pill border-2 border-ink bg-coral py-1 text-center text-[0.625rem] font-bold">Book a visit</div>
        </div>
      </PhoneFrame>
      <div className="mb-4 min-w-0 flex-1 border-2 border-ink bg-ink p-3 font-mono text-[0.6875rem] leading-relaxed text-paper">
        <p className="text-paper/60">$ release --all</p>
        {log.map((line, index) => (
          <p
            key={line.text}
            className="truncate [animation:log-line_6s_var(--ease-snap)_infinite_both]"
            style={{ animationDelay: `${index * 0.6}s` } as CSSProperties}
          >
            <span className={line.mark === "✓" ? "text-mint" : "text-gold"}>{line.mark}</span> {line.text}
          </p>
        ))}
      </div>
    </div>
  );
}

/** 62012: a page layout snapping into its grid */
export function WebScene({ className }: { className?: string }) {
  const blocks: { className: string; style: CSSProperties }[] = [
    { className: "col-span-6 h-14 bg-aubergine", style: { "--sx": "-18px", "--sy": "-10px", "--sr": "-3deg" } as CSSProperties },
    { className: "col-span-4 h-24 bg-coral", style: { "--sx": "14px", "--sy": "18px", "--sr": "4deg" } as CSSProperties },
    { className: "col-span-2 h-24 bg-gold hatch text-ink", style: { "--sx": "22px", "--sy": "-6px", "--sr": "-5deg" } as CSSProperties },
    { className: "col-span-2 h-10 bg-stone", style: { "--sx": "-10px", "--sy": "14px", "--sr": "3deg" } as CSSProperties },
    { className: "col-span-2 h-10 bg-stone", style: { "--sx": "8px", "--sy": "20px", "--sr": "-2deg" } as CSSProperties },
    { className: "col-span-2 h-10 bg-violet", style: { "--sx": "16px", "--sy": "10px", "--sr": "5deg" } as CSSProperties },
  ];
  return (
    <div aria-hidden="true" className={className}>
      <BrowserFrame>
        <div className="grid grid-cols-6 gap-2 p-3">
          {blocks.map((block, index) => (
            <div
              key={index}
              className={cn("border-2 border-ink [animation:layout-snap_5s_var(--ease-snap)_infinite_both]", block.className)}
              style={{ ...block.style, animationDelay: `${index * 0.12}s` }}
            />
          ))}
          <div className="col-span-6 mt-1 space-y-1.5">
            <span className="block h-1.5 w-4/5 bg-ink/15" />
            <span className="block h-1.5 w-3/5 bg-ink/15" />
          </div>
        </div>
      </BrowserFrame>
    </div>
  );
}

/** 62013: a reported issue moving through to resolved, with uptime below */
export function SupportScene({ className }: { className?: string }) {
  const columns = ["Reported", "Fixing", "Resolved"];
  return (
    <div aria-hidden="true" className={className}>
      <PanelFrame title="support · your-app">
        <div className="p-3">
          <div className="grid grid-cols-3 gap-3">
            {columns.map((column) => (
              <p key={column} className="font-mono text-[0.625rem] text-ink-soft">
                {column}
              </p>
            ))}
          </div>
          <div className="relative mt-2 grid grid-cols-3 gap-3">
            {columns.map((column) => (
              <div key={column} className="h-16 border-2 border-dashed border-ink/25" />
            ))}
            <div className="absolute inset-y-0 left-0 w-[calc((100%-1.5rem)/3)] [animation:ticket-move_7s_var(--ease-snap)_infinite_both]">
              <div className="flex h-16 flex-col justify-between border-2 border-ink bg-gold p-2">
                <span className="text-[0.6875rem] font-bold leading-tight">Login fails on Android 15</span>
                <span className="font-mono text-[0.5625rem]">#214</span>
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-end justify-between gap-3">
            <div className="flex h-8 flex-1 items-end gap-[3px]">
              {Array.from({ length: 30 }, (_, index) => (
                <span
                  key={index}
                  className={cn("flex-1", index === 17 ? "h-1/2 bg-gold" : "h-full bg-mint")}
                />
              ))}
            </div>
            <p className="font-mono text-[0.625rem] leading-tight text-ink-soft">
              uptime
              <br />
              30 days
            </p>
          </div>
        </div>
      </PanelFrame>
    </div>
  );
}

export const scenes = { build: BuildScene, web: WebScene, support: SupportScene };
