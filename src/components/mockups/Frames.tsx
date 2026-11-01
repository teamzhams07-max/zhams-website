import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// Device frames drawn in the logo's language: flat fills and a solid ink outline.
// Real screenshots can be dropped inside them later.

export function BrowserFrame({ url = "yourcompany.com", children, className }: { url?: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden border-2 border-ink bg-white", className)}>
      <div className="flex items-center gap-3 border-b-2 border-ink bg-stone px-3 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 border-2 border-ink bg-coral" />
          <span className="h-2.5 w-2.5 border-2 border-ink bg-gold" />
          <span className="h-2.5 w-2.5 border-2 border-ink bg-paper" />
        </span>
        <span className="min-w-0 flex-1 truncate border-2 border-ink bg-white px-2 py-0.5 font-mono text-[0.6875rem] text-ink-soft">
          {url}
        </span>
      </div>
      {children}
    </div>
  );
}

export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[2rem] border-2 border-ink bg-ink p-1.5", className)}>
      <div className="relative h-full overflow-hidden rounded-[1.6rem] bg-white">
        <span aria-hidden="true" className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-pill bg-ink" />
        {children}
      </div>
    </div>
  );
}

export function PanelFrame({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden border-2 border-ink bg-white", className)}>
      <div className="flex items-center justify-between border-b-2 border-ink bg-aubergine px-3 py-2">
        <span className="font-mono text-[0.6875rem] text-paper">{title}</span>
        <span className="flex items-center gap-1.5 font-mono text-[0.6875rem] text-paper/75">
          <span className="h-2 w-2 bg-mint" /> live
        </span>
      </div>
      {children}
    </div>
  );
}
