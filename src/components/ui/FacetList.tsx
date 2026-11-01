import { cn } from "@/lib/cn";

/** Bullet list marked with small logo facets instead of dots. */
type FacetListProps = {
  items: string[];
  columns?: 1 | 2;
  /** Colour of the facet marker, e.g. "text-gold" on dark grounds */
  markClassName?: string;
  className?: string;
};

export function FacetList({ items, columns = 1, markClassName, className }: FacetListProps) {
  return (
    <ul className={cn("grid gap-x-6 gap-y-2", columns === 2 && "sm:grid-cols-2", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-baseline gap-2.5 font-medium">
          <svg aria-hidden="true" viewBox="0 0 10 10" className={cn("h-2.5 w-2.5 shrink-0", markClassName)}>
            <polygon points="0,10 10,0 10,10" fill="currentColor" />
          </svg>
          {item}
        </li>
      ))}
    </ul>
  );
}
