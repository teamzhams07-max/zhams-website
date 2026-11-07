import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Project } from "@/lib/work";

/** Opening block of a case study, on the aubergine plane like the home feature. */
export function CaseHeader({ project, visual }: { project: Project; visual: ReactNode }) {
  return (
    <section className="bg-aubergine text-paper">
      <div className="container-site grid gap-12 py-14 md:py-20 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <Eyebrow tone="dark">Case study</Eyebrow>
          <h1 className="display mt-6 text-[clamp(2.6rem,6vw,5rem)]">{project.name}</h1>
          <p className="mt-6 max-w-xl text-xl text-paper/85">{project.summary}</p>
          <dl className="mt-10 grid max-w-lg grid-cols-2 border-t-2 border-paper/25">
            {project.facts.map((fact) => (
              <div key={fact.term} className="border-b-2 border-paper/25 py-4 pr-4">
                <dt className="font-mono text-[0.8125rem] text-paper/60">{fact.term}</dt>
                <dd className="mt-1 font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
          {project.url ? (
            <Button href={project.url} variant="outline" tone="dark" className="mt-10" arrow target="_blank" rel="noopener">
              Visit the live site
            </Button>
          ) : null}
        </div>
        <div className="min-w-0 lg:col-span-6 lg:col-start-7">{visual}</div>
      </div>
    </section>
  );
}
