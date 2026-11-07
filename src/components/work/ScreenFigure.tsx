import { cn } from "@/lib/cn";

/** A screenshot in a 2px ink frame with a mono caption. */
export function ScreenFigure({ src, alt, caption, className }: { src: string; alt: string; caption: string; className?: string }) {
  return (
    <figure className={cn("min-w-0", className)}>
      <div className="overflow-hidden border-2 border-ink bg-stone">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" decoding="async" className="block h-auto w-full" />
      </div>
      <figcaption className="mt-3 font-mono text-[0.8125rem] text-ink-soft">{caption}</figcaption>
    </figure>
  );
}
