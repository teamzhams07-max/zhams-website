import type { Metadata } from "next";
import { Cta } from "@/components/home/Cta";
import { HospitalSiteScreens } from "@/components/mockups/WorkScreens";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { assistantsPage } from "@/lib/assistants";
import { FacetList } from "@/components/ui/FacetList";
import { CaseHeader } from "@/components/work/CaseHeader";
import { ScreenFigure } from "@/components/work/ScreenFigure";
import { hospitalSite } from "@/lib/work";

export const metadata: Metadata = {
  title: "JASS Hospital website case study",
  description: hospitalSite.summary,
  alternates: { canonical: `${hospitalSite.href}/` },
};

const features = [
  {
    title: "Booking in a few taps",
    text: "A short form on the first screen: at the clinic or a home visit, name, phone and what you need. The hospital calls back to confirm.",
    points: ["Clinic or home visit", "Callback confirmation", "Works the same on any phone"],
  },
  {
    title: "Four languages",
    text: "English, Tamil, Hindi and Telugu, switchable from the top bar, so families across Chennai can read it in the language they're most comfortable with.",
    points: ["English · தமிழ் · हिन्दी · తెలుగు", "One switch, whole site", "Readable type in every script"],
  },
  {
    title: "Specialities people scroll through",
    text: "Thirteen specialities presented one at a time, each drawn as a field of light that reshapes as you scroll, instead of a long list nobody reads.",
    points: ["Scroll-driven animation", "One idea per screen", "Built for phones and desktops"],
  },
  {
    title: "Help at every step",
    text: "JASS JR, the on-site assistant, books visits by chat, fills in forms with visitors and puts emergencies first. WhatsApp, a 24/7 call button and current offers stay one tap away.",
    points: ["JASS JR assistant, by text or voice", "WhatsApp and call shortcuts", "Offers ticker"],
  },
];

export default function HospitalCasePage() {
  return (
    <>
      <CaseHeader project={hospitalSite} visual={<HospitalSiteScreens />} />

      {/* The brief */}
      <section aria-labelledby="brief-title" className="py-20 lg:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>The brief</Eyebrow>
          </div>
          <div className="lg:col-span-8">
            <h2 id="brief-title" className="display text-[clamp(2rem,4vw,3.5rem)]">
              A hospital that never closes needs a website that says so instantly.
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-ink-soft md:text-xl">
              JASS Hospital runs around the clock in Kolathur, with thirteen specialities and doctors who visit patients
              at home. The site had to make three things obvious within seconds: they&rsquo;re open right now, booking is
              easy, and every speciality is here, for families reading in four different languages.
            </p>
          </div>
        </div>
      </section>

      {/* What we built */}
      <section aria-labelledby="built-title" className="border-t-2 border-ink py-20 lg:py-28">
        <div className="container-site">
          <Eyebrow>What we built</Eyebrow>
          <h2 id="built-title" className="sr-only">
            What we built
          </h2>
          <ol className="mt-8 grid gap-px border-2 border-ink bg-ink md:grid-cols-2">
            {features.map((feature, index) => (
              <li key={feature.title} className="flex flex-col bg-paper p-6 md:p-10">
                <span className="display text-5xl text-coral" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="heading mt-6 text-2xl md:text-3xl">{feature.title}</h3>
                <p className="mt-3 text-lg text-ink-soft">{feature.text}</p>
                <FacetList items={feature.points} className="mt-6" />
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-col gap-4 border-2 border-ink bg-violet p-6 text-paper sm:flex-row sm:items-center sm:justify-between md:px-10">
            <p className="heading text-xl md:text-2xl">Everything JASS JR can do, and how we built it.</p>
            <Button href={`${assistantsPage.href}#jass-jr`} variant="outline" tone="dark" arrow className="self-start sm:self-auto">
              Meet JASS JR
            </Button>
          </div>
        </div>
      </section>

      {/* Screens */}
      <section aria-labelledby="screens-title" className="cut-top bg-stone pb-20 pt-[calc(3.5vw+4rem)] lg:pb-28">
        <div className="container-site">
          <Eyebrow>Screens</Eyebrow>
          <h2 id="screens-title" className="display mt-5 text-[clamp(2rem,4vw,3.5rem)]">
            Calm by day, alive by night.
          </h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <ScreenFigure
              className="lg:col-span-12"
              src="/images/work/jass-hospital-specialities.jpg"
              alt="Orthopedics speciality: a bone drawn in glowing particles beside the description"
              caption="Specialities · each one drawn in light as you scroll"
            />
            <ScreenFigure
              className="lg:col-span-8"
              src="/images/work/jass-hospital-home.jpg"
              alt="Home page with the 24-hour status card and booking form"
              caption="Home · live 24-hour status and booking on the first screen"
            />
            <ScreenFigure
              className="mx-auto w-full max-w-xs lg:col-span-4"
              src="/images/work/jass-hospital-mobile.jpg"
              alt="Home page on a phone with the call, WhatsApp and booking bar"
              caption="Phone · call, WhatsApp and booking always in reach"
            />
          </div>
        </div>
      </section>

      <Cta title="Need a website people trust?" text="We design and build sites that load fast, read clearly and get people to act." />
    </>
  );
}
