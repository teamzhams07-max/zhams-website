import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { BlacklineSiteScreens, HealthAppScreens, HospitalSiteScreens } from "@/components/mockups/WorkScreens";
import { blacklineSite, healthApp, hospitalSite, type Project } from "@/lib/work";
import { cn } from "@/lib/cn";

function ProjectRow({ project, index, visual, flip }: { project: Project; index: number; visual: ReactNode; flip?: boolean }) {
  return (
    <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
      <div className={cn("lg:col-span-5", flip && "lg:order-2 lg:col-start-8")}>
        <p className="font-mono text-[0.8125rem] text-paper/60">0{index} · {project.client}</p>
        <h3 className="display mt-4 text-[clamp(2.2rem,4.4vw,3.75rem)]">{project.name}</h3>
        <p className="mt-4 text-lg text-paper/85">{project.summary}</p>
        <dl className="mt-8 grid grid-cols-2 border-t-2 border-paper/25">
          {project.facts.map((fact) => (
            <div key={fact.term} className="border-b-2 border-paper/25 py-3 pr-4">
              <dt className="font-mono text-[0.8125rem] text-paper/60">{fact.term}</dt>
              <dd className="mt-1 font-semibold">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <Button href={project.href} variant="outline" tone="dark" className="mt-8" arrow>
          Read the case study
        </Button>
      </div>
      <div className={cn("min-w-0 lg:col-span-6", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-7")}>{visual}</div>
    </article>
  );
}

export function FeaturedWork() {
  return (
    <section aria-labelledby="work-title" className="cut-top bg-aubergine pb-20 pt-[calc(3.5vw+4rem)] text-paper lg:pb-28">
      <div className="container-site">
        <Eyebrow tone="dark">Selected work</Eyebrow>
        <h2 id="work-title" className="display mt-5 text-[clamp(2.2rem,4.6vw,4rem)]">
          Built for businesses people trust.
        </h2>
        <div className="mt-14 space-y-20 lg:space-y-28">
          <ProjectRow project={blacklineSite} index={1} visual={<BlacklineSiteScreens />} />
          <ProjectRow project={hospitalSite} index={2} visual={<HospitalSiteScreens />} flip />
          <ProjectRow project={healthApp} index={3} visual={<HealthAppScreens className="mx-auto max-w-md" />} />
        </div>
      </div>
    </section>
  );
}
