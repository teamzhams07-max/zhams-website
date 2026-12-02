import type { Metadata } from "next";
import { Cta } from "@/components/home/Cta";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FacetList } from "@/components/ui/FacetList";
import { PageHeader } from "@/components/ui/PageHeader";
import { interiorPage } from "@/lib/interior";

export const metadata: Metadata = {
  title: "Interior design",
  description: interiorPage.description,
  alternates: { canonical: `${interiorPage.href}/` },
};

/** A drawn floor plan in the site's flat, ink-outlined style. Decorative. */
function FloorPlan() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 240" className="h-auto w-full">
      <rect x="6" y="6" width="308" height="228" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="5" />
      {/* Walls */}
      <path d="M180 6V120M6 140H120M150 140H314M180 175V234" stroke="var(--color-ink)" strokeWidth="4" fill="none" />
      {/* Door swings */}
      <path d="M120 140A30 30 0 0 1 150 170" stroke="var(--color-ink)" strokeWidth="2" fill="none" strokeDasharray="4 3" />
      <path d="M180 120A25 25 0 0 0 205 145" stroke="var(--color-ink)" strokeWidth="2" fill="none" strokeDasharray="4 3" />
      {/* Living: sofa, rug, table */}
      <rect x="26" y="26" width="120" height="28" fill="var(--color-coral)" stroke="var(--color-ink)" strokeWidth="3" />
      <rect x="46" y="66" width="80" height="50" fill="var(--color-gold)" stroke="var(--color-ink)" strokeWidth="3" />
      <polygon points="76,78 100,78 100,104" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="2.5" />
      {/* Bedroom: bed */}
      <rect x="210" y="26" width="80" height="70" fill="var(--color-violet)" stroke="var(--color-ink)" strokeWidth="3" />
      <rect x="216" y="32" width="68" height="16" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="2.5" />
      {/* Kitchen: counters */}
      <path d="M200 214H294V160" stroke="var(--color-ink)" strokeWidth="14" fill="none" />
      <path d="M200 214H294V160" stroke="var(--color-stone)" strokeWidth="8" fill="none" />
      {/* Dining */}
      <rect x="36" y="168" width="70" height="44" fill="var(--color-magenta)" stroke="var(--color-ink)" strokeWidth="3" />
      {/* Plant */}
      <circle cx="150" cy="40" r="12" fill="var(--color-mint)" stroke="var(--color-ink)" strokeWidth="3" />
    </svg>
  );
}

export default function InteriorDesignPage() {
  return (
    <>
      <PageHeader
        eyebrow="Interior design"
        title={interiorPage.headline}
        lead={interiorPage.intro}
        aside={
          <div className="border-2 border-ink bg-stone p-6 md:p-10">
            <FloorPlan />
          </div>
        }
      >
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Button href="/contact" size="lg">
            Plan your space
          </Button>
          <Button href="#how" variant="text">
            How it works
          </Button>
        </div>
      </PageHeader>

      {/* Spaces */}
      <section aria-labelledby="spaces-title" className="py-20 lg:py-28">
        <div className="container-site">
          <Eyebrow>What we design</Eyebrow>
          <h2 id="spaces-title" className="sr-only">
            What we design
          </h2>
          <ul className="mt-8 grid gap-px border-2 border-ink bg-ink sm:grid-cols-2">
            {interiorPage.spaces.map((space, index) => (
              <li key={space.title} className="bg-paper p-6 md:p-10">
                <span className="font-mono text-[0.8125rem] text-ink-soft">0{index + 1}</span>
                <h3 className="heading mt-3 text-2xl md:text-3xl">{space.title}</h3>
                <p className="mt-3 text-lg text-ink-soft">{space.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Deliverables + process */}
      <section id="how" aria-labelledby="how-title" className="cut-top scroll-mt-24 bg-aubergine pb-20 pt-[calc(3.5vw+4rem)] text-paper lg:pb-28">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow tone="dark">What you get</Eyebrow>
            <h2 id="how-title" className="display mt-5 text-[clamp(2rem,4vw,3.5rem)]">
              See the room before anything is built.
            </h2>
            <FacetList items={interiorPage.deliverables} markClassName="text-gold" className="mt-8 gap-y-3 text-lg" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow tone="dark">How it works</Eyebrow>
            <ol className="mt-8 border-t-2 border-paper/25">
              {interiorPage.steps.map((step, index) => (
                <li key={step.title} className="flex gap-6 border-b-2 border-paper/25 py-5">
                  <span className="display w-10 shrink-0 text-3xl text-gold" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span>
                    <span className="heading block text-xl md:text-2xl">{step.title}</span>
                    <span className="mt-1 block text-paper/80">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Cta title="Got a space that needs a plan?" text="Tell us about the room, home or office, and what you'd like it to feel like." />
    </>
  );
}
