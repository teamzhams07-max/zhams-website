import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageSlot, imageExists } from "@/components/ui/ImageSlot";
import { RhyomaiScreens } from "@/components/mockups/RhyomaiScreens";
import { rhyomai } from "@/lib/work";


export function FeaturedWork() {
  return (
    <section aria-labelledby="work-title" className="cut-top bg-aubergine pb-20 pt-[calc(3.5vw+4rem)] text-paper lg:pb-28">
      <div className="container-site grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Eyebrow tone="dark" code="01">
            Selected work
          </Eyebrow>
          <h2 id="work-title" className="display mt-5 text-[clamp(3rem,7vw,6rem)]">
            Rhyomai
          </h2>
          <p className="mt-5 max-w-lg text-xl text-paper/85">
            {rhyomai.summary}
          </p>
          <dl className="mt-10 grid max-w-lg grid-cols-2 border-t-2 border-paper/25">
            {rhyomai.facts.map((fact) => (
              <div key={fact.term} className="border-b-2 border-paper/25 py-4 pr-4">
                <dt className="font-mono text-[0.8125rem] text-paper/60">{fact.term}</dt>
                <dd className="mt-1 font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <Button href={rhyomai.href} variant="outline" tone="dark" className="mt-10" arrow>
            Read the case study
          </Button>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          {imageExists("rhyomai.jpg") ? (
            <ImageSlot file="rhyomai.jpg" alt="Rhyomai app screens" mark="R" aspect="tall" cut="corner" />
          ) : (
            <RhyomaiScreens />
          )}
        </div>
      </div>
    </section>
  );
}
