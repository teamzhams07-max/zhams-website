import type { Metadata } from "next";
import { Cta } from "@/components/home/Cta";
import { RhyomaiScreens } from "@/components/mockups/RhyomaiScreens";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FacetList } from "@/components/ui/FacetList";
import { ImageSlot, imageExists } from "@/components/ui/ImageSlot";
import { rhyomai } from "@/lib/work";

export const metadata: Metadata = {
  title: "Rhyomai case study",
  description: rhyomai.summary,
  alternates: { canonical: "/work/rhyomai/" },
};

const parts = [
  {
    title: "Patient app",
    text: "An iOS and Android app where patients see their care plan, upcoming visits, medication reminders and reports in one calm place.",
    points: ["Appointments and reminders", "Medication schedule", "Reports and records", "Messages with the care team"],
  },
  {
    title: "Admin panel",
    text: "A web dashboard the client's staff use to run the platform day to day: patients, schedules, content and reports.",
    points: ["Patient and staff management", "Scheduling", "Content updates without code", "Usage reports"],
  },
  {
    title: "Brand system",
    text: "A name-to-pixel identity so the app, the panel and everything printed around them feel like one product.",
    points: ["Logo and colour system", "Typography", "Icon set", "App store assets"],
  },
];

const principles = [
  {
    title: "Clear before clever",
    text: "Patients may be unwell, anxious or new to smartphones. Every screen does one job, in plain words, with large touch targets.",
  },
  {
    title: "Trust by design",
    text: "Health information is sensitive. Access is limited by role, data is encrypted, and nothing is shown that a person doesn't need to see.",
  },
  {
    title: "Built with the people who run it",
    text: "We review working builds with the client every two weeks, so the admin panel matches how their staff actually work.",
  },
];

export default function RhyomaiPage() {
  const hasPhoto = imageExists("rhyomai.jpg");

  return (
    <>
      {/* Header on the aubergine plane, like the home feature */}
      <section className="bg-aubergine text-paper">
        <div className="container-site grid gap-12 py-14 md:py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Eyebrow tone="dark" code="01">
              Case study
            </Eyebrow>
            <h1 className="display mt-6 text-[clamp(3rem,8vw,7rem)]">{rhyomai.name}</h1>
            <p className="mt-6 max-w-xl text-xl text-paper/85">{rhyomai.summary}</p>
            <dl className="mt-10 grid max-w-lg grid-cols-2 border-t-2 border-paper/25">
              {rhyomai.facts.map((fact) => (
                <div key={fact.term} className="border-b-2 border-paper/25 py-4 pr-4">
                  <dt className="font-mono text-[0.8125rem] text-paper/60">{fact.term}</dt>
                  <dd className="mt-1 font-semibold">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0 lg:col-span-5 lg:col-start-8">
            {hasPhoto ? (
              <ImageSlot file="rhyomai.jpg" alt="Rhyomai app screens" mark="R" aspect="tall" cut="corner" priority />
            ) : (
              <RhyomaiScreens />
            )}
          </div>
        </div>
      </section>

      {/* The brief */}
      <section aria-labelledby="brief-title" className="py-20 lg:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>The brief</Eyebrow>
          </div>
          <div className="lg:col-span-8">
            <h2 id="brief-title" className="display text-[clamp(2rem,4vw,3.5rem)]">
              Make care feel simple, clear and human.
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-ink-soft md:text-xl">
              Our client wanted one place where patients could follow their care, and one place where staff could
              manage it, without the clutter and confusion of typical healthcare software. They asked us to take it
              from idea to launch: brand, design, engineering and the tools behind it.
            </p>
          </div>
        </div>
      </section>

      {/* What we're building */}
      <section aria-labelledby="parts-title" className="border-t-2 border-ink py-20 lg:py-28">
        <div className="container-site">
          <Eyebrow>What we&rsquo;re building</Eyebrow>
          <h2 id="parts-title" className="sr-only">
            What we&rsquo;re building
          </h2>
          <ol className="mt-8 grid gap-px border-2 border-ink bg-ink lg:grid-cols-3">
            {parts.map((part, index) => (
              <li key={part.title} className="flex flex-col bg-paper p-6 md:p-10">
                <span className="display text-5xl text-coral" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="heading mt-6 text-2xl md:text-3xl">{part.title}</h3>
                <p className="mt-3 text-lg text-ink-soft">{part.text}</p>
                <FacetList items={part.points} className="mt-6" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Principles, on gold */}
      <section aria-labelledby="principles-title" className="cut-top bg-gold pb-20 pt-[calc(3.5vw+4rem)] lg:pb-28">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <h2 id="principles-title" className="display text-[clamp(2rem,3.6vw,3.25rem)] lg:col-span-4">
            How we&rsquo;re approaching it.
          </h2>
          <ul className="grid gap-px border-2 border-ink bg-ink lg:col-span-8">
            {principles.map((principle) => (
              <li key={principle.title} className="bg-gold p-6 md:p-8">
                <h3 className="heading text-xl md:text-2xl">{principle.title}</h3>
                <p className="mt-2 text-lg">{principle.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Screens: real screenshots drop in as rhyomai-2.jpg and rhyomai-3.jpg */}
      <section aria-labelledby="screens-title" className="py-20 lg:py-28">
        <div className="container-site">
          <Eyebrow>Screens</Eyebrow>
          <h2 id="screens-title" className="display mt-5 text-[clamp(2rem,4vw,3.5rem)]">
            A first look.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <ImageSlot file="rhyomai-2.jpg" alt="Rhyomai patient app screens" mark="R" aspect="wide" />
            <ImageSlot file="rhyomai-3.jpg" alt="Rhyomai admin panel" mark="R" aspect="wide" />
          </div>
        </div>
      </section>

      {/* Status */}
      <section aria-labelledby="status-title" className="border-t-2 border-ink py-16 lg:py-20">
        <div className="container-site grid gap-6 lg:grid-cols-12 lg:items-center">
          <p className="font-mono text-[0.8125rem] text-ink-soft lg:col-span-4">Status · In development</p>
          <h2 id="status-title" className="heading text-2xl md:text-3xl lg:col-span-8">
            Rhyomai is in active development. We&rsquo;ll share results here after launch.
          </h2>
        </div>
      </section>

      <Cta title="Building something in healthcare?" text="We understand the care that sensitive products need. Tell us what you have in mind." />
    </>
  );
}
