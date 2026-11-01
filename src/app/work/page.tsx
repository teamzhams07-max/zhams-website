import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Cta } from "@/components/home/Cta";
import { RhyomaiScreens } from "@/components/mockups/RhyomaiScreens";
import { ImageSlot, imageExists } from "@/components/ui/ImageSlot";
import { PageHeader } from "@/components/ui/PageHeader";
import { rhyomai } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies from Z-Hams: the apps, websites and software we design, build and support.",
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="What we’re building."
        lead="We’re a young studio, so this list is short and honest. Every project here is real, and new case studies are added as projects launch."
      />

      <section aria-label="Case studies" className="py-16 lg:py-24">
        <div className="container-site">
          <Link
            href={rhyomai.href}
            className="group grid border-2 border-ink bg-aubergine text-paper lg:grid-cols-12"
          >
            <div className="flex min-w-0 flex-col p-6 md:p-10 lg:col-span-6">
              <span className="font-mono text-[0.8125rem] text-paper/70">01 · Case study</span>
              <span className="display mt-4 text-[clamp(2.6rem,6vw,5rem)] group-hover:text-coral">{rhyomai.name}</span>
              <span className="mt-4 max-w-lg text-lg text-paper/85">{rhyomai.summary}</span>
              <dl className="mt-8 grid max-w-lg grid-cols-2 border-t-2 border-paper/25">
                {rhyomai.facts.map((fact) => (
                  <div key={fact.term} className="border-b-2 border-paper/25 py-3 pr-4">
                    <dt className="font-mono text-[0.8125rem] text-paper/60">{fact.term}</dt>
                    <dd className="mt-1 font-semibold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <span className="mt-auto inline-flex items-center gap-2 pt-10 font-semibold underline decoration-2 decoration-paper/30 underline-offset-[6px] group-hover:decoration-coral">
                Read the case study
                <ArrowRight aria-hidden="true" strokeWidth={2.25} className="h-4 w-4" />
              </span>
            </div>
            <div className="min-w-0 p-6 md:p-10 lg:col-span-6">
              {imageExists("rhyomai.jpg") ? (
                <ImageSlot file="rhyomai.jpg" alt="Rhyomai app screens" mark="R" aspect="tall" cut="corner" />
              ) : (
                <RhyomaiScreens />
              )}
            </div>
          </Link>

          {/* An honest empty slot instead of padding the list with filler */}
          <div className="mt-6 grid border-2 border-dashed border-ink/40 p-6 text-ink-soft md:grid-cols-12 md:items-center md:p-10">
            <p className="font-mono text-[0.8125rem] md:col-span-2">02 · Next</p>
            <p className="heading mt-3 text-2xl text-ink md:col-span-6 md:mt-0">Your project could be the next case study.</p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 font-semibold text-ink underline decoration-2 decoration-ink/25 underline-offset-[6px] hover:decoration-coral md:col-span-4 md:mt-0 md:justify-self-end"
            >
              Start a project
              <ArrowRight aria-hidden="true" strokeWidth={2.25} className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
