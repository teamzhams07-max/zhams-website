import { Plus } from "lucide-react";
import type { Faq as FaqItem } from "@/lib/services";

/** Accessible accordion built on <details>, so it works without JavaScript. */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t-2 border-ink">
      {items.map((item) => (
        <details key={item.q} className="group border-b-2 border-ink">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <span className="heading text-lg md:text-xl">{item.q}</span>
            <Plus
              aria-hidden="true"
              strokeWidth={2.5}
              className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="max-w-3xl pb-6 text-lg text-ink-soft">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
