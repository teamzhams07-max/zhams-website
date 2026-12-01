import { Star } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";
import { reviews as allReviews, type Review } from "@/lib/reviews";

function Stars({ rating }: { rating: number }) {
  return (
    <p className="flex gap-1" role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          strokeWidth={2}
          className={cn("h-5 w-5", i < rating ? "fill-gold text-gold" : "text-ink/25")}
        />
      ))}
    </p>
  );
}

/** One review: stars, the client's own words, and who said it. */
export function ReviewCard({ review, className }: { review: Review; className?: string }) {
  return (
    <figure className={cn("flex flex-col border-2 border-ink bg-paper p-6 md:p-10", className)}>
      <Stars rating={review.rating} />
      <blockquote className="mb-8 mt-6 space-y-4 text-lg text-ink md:text-xl">
        {review.text.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-3 border-t-2 border-ink pt-5 font-mono text-[0.8125rem] text-ink-soft">
        <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3 shrink-0">
          <polygon points="0,12 12,0 12,12" fill="var(--color-coral)" />
        </svg>
        <span>
          <span className="font-semibold text-ink">{review.author}</span> · Client
        </span>
      </figcaption>
    </figure>
  );
}

/** "What clients say" section. Pass `project` to show only that project's reviews. */
export function Reviews({ project, className }: { project?: string; className?: string }) {
  const list = project ? allReviews.filter((review) => review.project === project) : allReviews;
  if (list.length === 0) return null;

  return (
    <section aria-labelledby="reviews-title" className={cn("py-20 lg:py-28", className)}>
      <div className="container-site grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow>Reviews</Eyebrow>
          <h2 id="reviews-title" className="display mt-5 text-[clamp(2.2rem,4.6vw,4rem)]">
            {project ? "In the client’s words." : "What clients say."}
          </h2>
        </div>
        <div className={cn("grid gap-6 lg:col-span-8", list.length > 1 && "md:grid-cols-2")}>
          {list.map((review) => (
            <ReviewCard key={review.author + review.text[0].slice(0, 16)} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
