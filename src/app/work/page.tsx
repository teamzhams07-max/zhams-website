import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Cta } from "@/components/home/Cta";
import { BlacklineSiteScreens, HealthAppScreens, HospitalSiteScreens } from "@/components/mockups/WorkScreens";
import { SanaAvatar } from "@/components/assistants/SanaAvatar";
import { PageHeader } from "@/components/ui/PageHeader";
import { assistantsPage } from "@/lib/assistants";
import { projects, type Project } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies from Z-Hams: the apps, websites and software we design, build and support.",
  alternates: { canonical: "/work/" },
};

const visuals: Record<string, ReactNode> = {
  "blackline-detailing": <BlacklineSiteScreens />,
  "jass-hospital": <HospitalSiteScreens />,
  "healthcare-app": <HealthAppScreens className="mx-auto max-w-sm" />,
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link href={project.href} className="group grid border-2 border-ink bg-aubergine text-paper lg:grid-cols-12">
      <div className="flex min-w-0 flex-col p-6 md:p-10 lg:col-span-6">
        <span className="font-mono text-[0.8125rem] text-paper/70">
          0{index + 1} · {project.client}
        </span>
        <span className="display mt-4 text-[clamp(2.2rem,4.6vw,4rem)] group-hover:text-coral">{project.name}</span>
        <span className="mt-4 max-w-lg text-lg text-paper/85">{project.summary}</span>
        <dl className="mt-8 grid max-w-lg grid-cols-2 border-t-2 border-paper/25">
          {project.facts.map((fact) => (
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
      {/* *:w-full keeps the browser frame from sizing itself to its URL on phones */}
      <div className="flex min-w-0 items-center p-6 *:w-full md:p-10 lg:col-span-6">{visuals[project.slug]}</div>
    </Link>
  );
}

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="What we’ve built so far."
        lead="We’re a young studio, so this list is short and honest. Every project here is real, and new case studies are added as projects launch. Some clients stay confidential, and we respect that."
      />

      <section aria-label="Case studies" className="py-16 lg:py-24">
        <div className="container-site space-y-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}

          {/* Assistants: Sana (our model) and JASS JR (live on the hospital site) */}
          <Link href={assistantsPage.href} className="group grid border-2 border-ink bg-violet text-paper lg:grid-cols-12">
            <div className="flex min-w-0 flex-col p-6 md:p-10 lg:col-span-7">
              <span className="font-mono text-[0.8125rem] text-paper/75">
                0{projects.length + 1} · AI assistants &amp; chatbots
              </span>
              <span className="display mt-4 text-[clamp(2.2rem,4.6vw,4rem)] group-hover:text-gold">Sana &amp; JASS JR</span>
              <span className="mt-4 max-w-xl text-lg text-paper/90">
                Two assistants we built. Sana, our model assistant, talks and listens in English and Tamil and handles
                email, tasks and reminders. JASS JR, our Naura AI adapted for the JASS Hospital website, books visits,
                fills in forms and puts emergencies first.
              </span>
              <dl className="mt-8 grid max-w-xl grid-cols-2 border-t-2 border-paper/30">
                {[
                  { term: "Sana", value: "Model assistant · AI-powered" },
                  { term: "JASS JR", value: "Live · Scripted" },
                ].map((fact) => (
                  <div key={fact.term} className="border-b-2 border-paper/30 py-3 pr-4">
                    <dt className="font-mono text-[0.8125rem] text-paper/70">{fact.term}</dt>
                    <dd className="mt-1 font-semibold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <span className="mt-auto inline-flex items-center gap-2 pt-10 font-semibold underline decoration-2 decoration-paper/40 underline-offset-[6px] group-hover:decoration-gold">
                See what they can do
                <ArrowRight aria-hidden="true" strokeWidth={2.25} className="h-4 w-4" />
              </span>
            </div>
            <div className="flex min-w-0 items-center justify-center p-10 lg:col-span-5">
              <SanaAvatar className="w-44 md:w-56" />
            </div>
          </Link>

          {/* An honest empty slot instead of padding the list with filler */}
          <div className="grid border-2 border-dashed border-ink/40 p-6 text-ink-soft md:grid-cols-12 md:items-center md:p-10">
            <p className="font-mono text-[0.8125rem] md:col-span-2">0{projects.length + 2} · Next</p>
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
