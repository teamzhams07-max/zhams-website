import { FacetMark } from "@/components/brand/FacetMark";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function NotFound() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-site grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Eyebrow code="404">Page not found</Eyebrow>
          <h1 className="display mt-6 text-[clamp(2.6rem,6vw,5.5rem)]">This piece doesn&rsquo;t fit anywhere.</h1>
          <p className="mt-6 max-w-lg text-lg text-ink-soft md:text-xl">
            The page you were looking for has moved or never existed. Everything else is still in one piece.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Button href="/" size="lg">
              Back to home
            </Button>
            <Button href="/contact" variant="text">
              Contact us
            </Button>
          </div>
        </div>
        {/* The mark, one facet knocked loose */}
        <div className="relative mx-auto h-72 lg:col-span-5 lg:h-96">
          <FacetMark loose="right" className="h-full w-auto" />
        </div>
      </div>
    </section>
  );
}
