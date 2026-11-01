import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

type PageHeaderProps = {
  eyebrow: string;
  code?: string;
  title: string;
  lead?: ReactNode;
  /** Optional visual on the right (desktop) / below (mobile) */
  aside?: ReactNode;
  children?: ReactNode;
  className?: string;
};

/** Opening block of an inner page: eyebrow, wide headline, lead paragraph. */
export function PageHeader({ eyebrow, code, title, lead, aside, children, className }: PageHeaderProps) {
  return (
    <section className={cn("border-b-2 border-ink", className)}>
      <div className={cn("container-site grid gap-10 py-14 md:py-20", aside ? "lg:grid-cols-12 lg:items-center" : null)}>
        <div className={aside ? "lg:col-span-7" : "max-w-5xl"}>
          <Eyebrow code={code}>{eyebrow}</Eyebrow>
          <h1 className="display mt-6 text-[clamp(2.4rem,5vw,4.75rem)]">{title}</h1>
          {lead ? <div className="mt-6 max-w-2xl text-lg text-ink-soft md:text-xl">{lead}</div> : null}
          {children}
        </div>
        {aside ? <div className="min-w-0 lg:col-span-5">{aside}</div> : null}
      </div>
    </section>
  );
}
