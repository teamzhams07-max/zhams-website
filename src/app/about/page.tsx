import type { Metadata } from "next";
import { FacetMark } from "@/components/brand/FacetMark";
import { Cta } from "@/components/home/Cta";
import { Founders } from "@/components/home/Founders";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { PageHeader } from "@/components/ui/PageHeader";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";
import { showPeople, teamSize } from "@/lib/team";

export const metadata: Metadata = {
  title: "About",
  description: `${site.name} is a software company in Chennai, founded in 2026 by three friends.`,
  alternates: { canonical: "/about/" },
};

// Plain facts instead of vanity metrics
const facts = [
  { term: "Founded", value: "2026" },
  { term: "Based in", value: "Chennai, India" },
  { term: "Team", value: `${teamSize} people` },
  { term: "Founders", value: "3" },
];

const values = [
  {
    title: "Say it straight",
    text: "If an idea won't work, or will cost more than it's worth, we say so before you spend money on it.",
  },
  {
    title: "Show, don't report",
    text: "Progress means working software you can tap and click, every two weeks, not status updates.",
  },
  {
    title: "Build it to last",
    text: "Clean code, written down decisions and tests, so the product stays easy to change for years.",
  },
  {
    title: "Stay after launch",
    text: "We'd rather keep a client for five years than win a new one every month.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A software company, started by three friends in Chennai."
        lead={`${site.name} builds custom software, websites and long-term support for businesses. We founded it in 2026 to do one thing well: make software that the people using it can rely on, every day.`}
        aside={
          <div className="relative mx-auto h-72 max-w-sm sm:h-96">
            <div
              aria-hidden="true"
              className="absolute inset-y-4 left-1/2 w-[70%] -translate-x-[40%] bg-stone text-gold-deep hatch [clip-path:polygon(22%_0,100%_0,78%_100%,0_100%)]"
            />
            <FacetMark className="relative mx-auto h-full w-auto" />
          </div>
        }
      />

      {/* Facts strip */}
      <section aria-label="Company facts" className="border-b-2 border-ink">
        <dl className="container-site grid grid-cols-2 lg:grid-cols-4">
          {facts.map((fact, index) => (
            <div
              key={fact.term}
              className={cn(
                "border-ink py-8 pr-4",
                index % 2 === 1 && "border-l-2 pl-6",
                index >= 2 && "max-lg:border-t-2",
                index === 2 && "lg:border-l-2 lg:pl-6",
              )}
            >
              <dt className="font-mono text-[0.8125rem] text-ink-soft">{fact.term}</dt>
              <dd className="display mt-2 text-3xl md:text-4xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* How we work */}
      <section aria-labelledby="values-title" className="py-20 lg:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>How we work</Eyebrow>
            <h2 id="values-title" className="display mt-5 text-[clamp(2rem,3.6vw,3.25rem)]">
              Four rules we don&rsquo;t bend.
            </h2>
          </div>
          <ol className="grid gap-px border-2 border-ink bg-ink sm:grid-cols-2 lg:col-span-8">
            {values.map((value, index) => (
              <li key={value.title} className="bg-paper p-6 md:p-8">
                <span className="display text-4xl text-coral" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="heading mt-4 text-xl md:text-2xl">{value.title}</h3>
                <p className="mt-2 text-lg text-ink-soft">{value.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {showPeople ? (
        <>
          <div className="border-t-2 border-ink">
            <Founders showAboutLink={false} />
          </div>

          {/* The whole team: photo drops in as team.jpg */}
          <section aria-labelledby="team-title" className="pb-20 lg:pb-28">
            <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <ImageSlot file="team.jpg" alt={`The ${site.name} team in Chennai`} mark={String(teamSize)} aspect="wide" />
              </div>
              <div className="lg:col-span-4">
                <h2 id="team-title" className="heading text-2xl md:text-3xl">
                  And the {teamSize} people who build it with them.
                </h2>
                <p className="mt-4 text-lg text-ink-soft">
                  Mobile and web engineers, designers and testers, working together from one studio in Chennai.
                </p>
              </div>
            </div>
          </section>
        </>
      ) : null}

      {/* Registered activities */}
      <section aria-labelledby="registered-title" className="cut-top bg-aubergine pb-16 pt-[calc(3.5vw+3.5rem)] text-paper">
        <div className="container-site grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow tone="dark">Registered activities</Eyebrow>
            <h2 id="registered-title" className="heading mt-4 text-2xl md:text-3xl">
              What we&rsquo;re registered to do, and nothing else.
            </h2>
          </div>
          <ul className="lg:col-span-8">
            {services.map((service) => (
              <li key={service.code} className="flex items-baseline gap-6 border-b-2 border-paper/25 py-4 first:border-t-2">
                <span className="font-mono text-gold">{service.code}</span>
                <span className="text-lg">{service.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta />
    </>
  );
}
