import type { Metadata } from "next";
import { Cta } from "@/components/home/Cta";
import { HealthAppScreens } from "@/components/mockups/WorkScreens";
import { PhoneFrame } from "@/components/mockups/Frames";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FacetList } from "@/components/ui/FacetList";
import { CaseHeader } from "@/components/work/CaseHeader";
import { ScreenFigure } from "@/components/work/ScreenFigure";
import { healthApp } from "@/lib/work";

// Under NDA: see the note in src/lib/work.ts before changing any copy or screenshot here.

export const metadata: Metadata = {
  title: "Healthcare app case study",
  description: healthApp.summary,
  alternates: { canonical: `${healthApp.href}/` },
};

const parts = [
  {
    title: "Patient app",
    text: "An Android and iOS app where patients keep their appointments, prescriptions and lab reports together, and can reach the people caring for them.",
    points: ["Appointments and history", "Prescriptions and reports", "Messages", "Light and dark themes"],
  },
  {
    title: "Admin panel",
    text: "A web dashboard the provider's staff use to run the service day to day, without asking developers for every change.",
    points: ["Patients and staff", "Schedules and requests", "Content updates without code", "Reports"],
  },
  {
    title: "Design system",
    text: "One set of colours, type, icons and components shared by the app and the panel, so both feel like one product.",
    points: ["Colour and type system", "Icon set", "Component library", "Store assets"],
  },
];

const principles = [
  {
    title: "Clear before clever",
    text: "Patients may be unwell, anxious or new to smartphones. Every screen does one job, in plain words, with large touch targets.",
  },
  {
    title: "No passwords to forget",
    text: "Sign-in is a mobile number and a six-digit SMS code. Nothing to remember, nothing to reset.",
  },
  {
    title: "Trust by design",
    text: "Health information is sensitive. Access is limited by role, data is encrypted, and nothing is shown that a person doesn't need to see.",
  },
];

export default function HealthAppCasePage() {
  return (
    <>
      <CaseHeader project={healthApp} visual={<HealthAppScreens className="mx-auto max-w-md" />} />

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
              Our client wanted one place for patients to follow their care, and one place for staff to manage it,
              without the clutter of typical healthcare software. We&rsquo;re taking it from idea to launch: design,
              engineering and the tools behind it. The product and client stay confidential until launch.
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

      {/* Screens: chosen so no product name, client or core idea is visible */}
      <section aria-labelledby="screens-title" className="py-20 lg:py-28">
        <div className="container-site">
          <Eyebrow>Screens</Eyebrow>
          <h2 id="screens-title" className="display mt-5 text-[clamp(2rem,4vw,3.5rem)]">
            A first look.
          </h2>
          <div className="mt-10 grid items-start gap-8 md:grid-cols-2 lg:grid-cols-4">
            <figure className="min-w-0">
              <PhoneFrame className="mx-auto aspect-[48/100] w-full max-w-[16rem]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/work/health-app-sign-in.jpg" alt="Sign-in with a six-digit SMS code" loading="lazy" className="block h-full w-full object-cover object-top" />
              </PhoneFrame>
              <figcaption className="mt-3 text-center font-mono text-[0.8125rem] text-ink-soft">Sign in · no password</figcaption>
            </figure>
            <figure className="min-w-0">
              <PhoneFrame className="mx-auto aspect-[48/100] w-full max-w-[16rem]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/work/health-app-onboarding.jpg" alt="Onboarding: appointments, prescriptions and lab reports in one place" loading="lazy" className="block h-full w-full object-cover object-top" />
              </PhoneFrame>
              <figcaption className="mt-3 text-center font-mono text-[0.8125rem] text-ink-soft">Onboarding · one idea per screen</figcaption>
            </figure>
            <div className="flex min-w-0 flex-col gap-8 md:col-span-2">
              <ScreenFigure
                src="/images/work/health-app-appearance.jpg"
                alt="Appearance settings with system, light and dark themes"
                caption="Settings · system, light and dark themes"
              />
              <ScreenFigure
                src="/images/work/health-app-symptoms.jpg"
                alt="Symptom picker with tappable chips and a free-text box"
                caption="Booking · symptoms in a tap, details in your own words"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Status */}
      <section aria-labelledby="status-title" className="border-t-2 border-ink py-16 lg:py-20">
        <div className="container-site grid gap-6 lg:grid-cols-12 lg:items-center">
          <p className="font-mono text-[0.8125rem] text-ink-soft lg:col-span-4">Status · In development</p>
          <h2 id="status-title" className="heading text-2xl md:text-3xl lg:col-span-8">
            The app is in active development. We&rsquo;ll share more after launch, with the client&rsquo;s permission.
          </h2>
        </div>
      </section>

      <Cta title="Building something in healthcare?" text="We understand the care sensitive products need, including keeping your idea confidential." />
    </>
  );
}
