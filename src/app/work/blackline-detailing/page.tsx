import type { Metadata } from "next";
import { Cta } from "@/components/home/Cta";
import { BlacklineSiteScreens } from "@/components/mockups/WorkScreens";
import { Reviews } from "@/components/reviews/Reviews";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FacetList } from "@/components/ui/FacetList";
import { CaseHeader } from "@/components/work/CaseHeader";
import { ScreenFigure } from "@/components/work/ScreenFigure";
import { blacklineSite } from "@/lib/work";

export const metadata: Metadata = {
  title: "Blackline Detailing Studio website case study",
  description: blacklineSite.summary,
  alternates: { canonical: `${blacklineSite.href}/` },
};

const features = [
  {
    title: "A showroom, not a brochure",
    text: "A dark, cinematic design where the cars do the talking: a hero carousel of finished work, full-bleed photos and bold type that matches the studio's brand.",
    points: ["Hero carousel of real cars", "Brand-matched black and red", "Fast on mobile data"],
  },
  {
    title: "Eleven services, clearly laid out",
    text: "Ceramic coating, PPF, paint correction, wrapping and more, each with its own before-and-after gallery that opens on a tap.",
    points: ["One row per service", "Tap-to-enlarge galleries", "Easy for the studio to update"],
  },
  {
    title: "The work speaks first",
    text: "A selected projects gallery shows each car with the exact services it got, so visitors see real results from their own city.",
    points: ["Car-by-car project gallery", "Services listed on every car", "Swipe on phones"],
  },
  {
    title: "Booking one tap away",
    text: "Call and WhatsApp buttons follow you down the page, real Google reviews build trust, and a short form sends enquiries straight to the studio.",
    points: ["Sticky call and WhatsApp bar", "Customer reviews section", "Enquiry form with service picker"],
  },
];

export default function BlacklineCasePage() {
  return (
    <>
      <CaseHeader project={blacklineSite} visual={<BlacklineSiteScreens />} />

      {/* The brief */}
      <section aria-labelledby="brief-title" className="py-20 lg:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>The brief</Eyebrow>
          </div>
          <div className="lg:col-span-8">
            <h2 id="brief-title" className="display text-[clamp(2rem,4vw,3.5rem)]">
              A detailing studio sells a finish you have to see to believe.
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-ink-soft md:text-xl">
              Blackline details, protects and customises cars in Kolathur, Chennai. Their work is visual, so the website
              had to feel as polished as a freshly coated car: show the results up front, explain every service simply,
              and turn a visitor into a call or a WhatsApp message in one tap.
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
        </div>
      </section>

      {/* Screens */}
      <section aria-labelledby="screens-title" className="cut-top bg-stone pb-20 pt-[calc(3.5vw+4rem)] lg:pb-28">
        <div className="container-site">
          <Eyebrow>Screens</Eyebrow>
          <h2 id="screens-title" className="display mt-5 text-[clamp(2rem,4vw,3.5rem)]">
            Black, bold and built to book.
          </h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <ScreenFigure
              className="lg:col-span-12"
              src="/images/work/blackline-home.jpg"
              alt="Home page with a carousel of detailed cars under the headline Perfection is in the details"
              caption="Home · a carousel of finished cars and booking on the first screen"
            />
            <ScreenFigure
              className="lg:col-span-8"
              src="/images/work/blackline-works.jpg"
              alt="Selected projects gallery showing a Mahindra XUV700, Toyota Hilux and Mercedes-Benz CLA"
              caption="Works · every car with the services it got"
            />
            <ScreenFigure
              className="mx-auto w-full max-w-xs lg:col-span-4"
              src="/images/work/blackline-mobile.jpg"
              alt="Home page on a phone with the call and WhatsApp bar"
              caption="Phone · call and WhatsApp always in reach"
            />
          </div>
        </div>
      </section>

      <Reviews project={blacklineSite.slug} />

      <Cta title="Want a website that sells your work?" text="We design and build sites that load fast, look the part and get customers to call." />
    </>
  );
}
