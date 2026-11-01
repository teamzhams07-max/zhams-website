import "server-only";
import fs from "node:fs";
import path from "node:path";
import { cn } from "@/lib/cn";
import { ImagePlaceholder, aspectClass, type ImageAspect } from "./ImagePlaceholder";

type ImageSlotProps = {
  /** Filename inside /public/images, e.g. "lokesh.jpg" */
  file: string;
  alt: string;
  /** Initial shown on the placeholder while the file is missing */
  mark: string;
  aspect?: ImageAspect;
  /** Crop the frame on one of the logo's facet angles */
  cut?: "none" | "corner";
  priority?: boolean;
  className?: string;
};

/** Checked at build time (and on every request in dev), so dropping a file in is all it takes. */
export function imageExists(file: string) {
  try {
    return fs.statSync(path.join(process.cwd(), "public", "images", file)).isFile();
  } catch {
    return false;
  }
}

/**
 * A framed image slot wired to /public/images/<file>.
 * Renders the photo in full colour if it exists, otherwise a matching <ImagePlaceholder>.
 */
export function ImageSlot({ file, alt, mark, aspect = "portrait", cut = "none", priority = false, className }: ImageSlotProps) {
  const exists = imageExists(file);

  return (
    // The ink fill shows through as a 2px outline around the inset image, which also follows the cut corner
    <div className={cn("relative bg-ink p-[2px]", aspectClass[aspect], cut === "corner" && "cut-corner", className)}>
      <div className={cn("relative h-full w-full overflow-hidden bg-stone", cut === "corner" && "cut-corner")}>
        {exists ? (
          // A plain <img> keeps the static export simple; images are served as-is from /public.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/images/${file}`}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-(--ease-snap) motion-safe:group-hover:scale-[1.03]"
          />
        ) : (
          <ImagePlaceholder mark={mark} caption={process.env.NODE_ENV === "development" ? `images/${file}` : undefined} />
        )}
      </div>
      {!exists ? <span className="sr-only">{alt} (photo coming soon)</span> : null}
    </div>
  );
}
