import { cn } from "@/lib/cn";

export type ImageAspect = "portrait" | "tall" | "square" | "wide";

export const aspectClass: Record<ImageAspect, string> = {
  portrait: "aspect-[3/4]",
  tall: "aspect-[4/5]",
  square: "aspect-square",
  wide: "aspect-[16/10]",
};

type ImagePlaceholderProps = {
  /** Initial or short word shown while the photo is missing, e.g. "L" */
  mark: string;
  /** Filename hint, shown in development only */
  caption?: string;
  className?: string;
};

/**
 * Stand-in shown until a real photo exists in /public/images: a hatched gold plane
 * with a large initial, so an unfinished page still looks intentional.
 */
export function ImagePlaceholder({ mark, caption, className }: ImagePlaceholderProps) {
  return (
    <div className={cn("absolute inset-0 bg-stone text-gold-deep hatch", className)}>
      <span
        aria-hidden="true"
        className="display absolute bottom-3 left-4 text-[7rem] leading-none text-ink/85 md:text-[8rem]"
      >
        {mark}
      </span>
      {caption ? (
        <span className="absolute right-3 top-3 border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[0.6875rem] text-ink">
          {caption}
        </span>
      ) : null}
    </div>
  );
}
