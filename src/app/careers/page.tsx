import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FacetList } from "@/components/ui/FacetList";
import { PageHeader } from "@/components/ui/PageHeader";
import { site } from "@/lib/site";
import { teamSize } from "@/lib/team";

export const metadata: Metadata = {
  title: "Careers",
  description: `Work at ${site.name}, a software company in Chennai: engineering, design and support roles.`,
  alternates: { canonical: "/careers/" },
};

const reasons = [
  {
    title: "Real ownership",
    text: `With ${teamSize} people, nobody is a cog. You'll own features from first sketch to release.`,
  },
  {
    title: "Real users",
    text: "What you build ships to app stores and websites that people use every day, including in healthcare.",
  },
  {
    title: "Learn from the founders",
    text: "The founders work on projects alongside the team. Questions get answered the same day.",
  },
];

const roles = [
  { title: "Engineering", areas: ["Mobile (iOS / Android)", "Web front end", "Back end and APIs"] },
  { title: "Design", areas: ["UI and UX design", "Product research", "Brand and visual design"] },
  { title: "Quality & support", areas: ["Testing and QA", "Client support", "Monitoring and releases"] },
];

const applySubject = encodeURIComponent("Careers at Z-Hams");

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="Build software people rely on, with a team that knows your name."
        lead={`${site.name} is growing. We hire engineers, designers and testers in Chennai who care about doing the work properly.`}
      >
        <div className="mt-9">
          <Button href={`mailto:${site.contact.email}?subject=${applySubject}`} size="lg">
            Send us your work
          </Button>
        </div>
      </PageHeader>

      <section aria-labelledby="why-title" className="py-20 lg:py-28">
        <div className="container-site">
          <Eyebrow>Why {site.name}</Eyebrow>
          <h2 id="why-title" className="sr-only">
            Why work at {site.name}
          </h2>
          <ul className="mt-8 grid gap-px border-2 border-ink bg-ink lg:grid-cols-3">
            {reasons.map((reason) => (
              <li key={reason.title} className="bg-paper p-6 md:p-10">
                <h3 className="heading text-2xl">{reason.title}</h3>
                <p className="mt-3 text-lg text-ink-soft">{reason.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="roles-title" className="cut-top bg-gold pb-20 pt-[calc(3.5vw+4rem)] lg:pb-28">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="roles-title" className="display text-[clamp(2rem,3.6vw,3.25rem)]">
              Who we hire.
            </h2>
            <p className="mt-5 text-lg">
              There are no open positions listed right now, but we always want to hear from good people. Send a short
              note and something you&rsquo;ve made.
            </p>
          </div>
          <ul className="grid gap-px border-2 border-ink bg-ink md:grid-cols-3 lg:col-span-8">
            {roles.map((role) => (
              <li key={role.title} className="bg-gold p-6 md:p-8">
                <h3 className="heading text-xl md:text-2xl">{role.title}</h3>
                <FacetList items={role.areas} className="mt-4" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="apply-title" className="py-20 lg:py-28">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow>How to apply</Eyebrow>
            <h2 id="apply-title" className="display mt-5 text-[clamp(2.2rem,4.6vw,4rem)]">
              Email us. A person reads every one.
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-lg text-ink-soft">
              Tell us what you do, link to your work (GitHub, Behance, a live app or site) and attach your CV.
            </p>
            <a
              href={`mailto:${site.contact.email}?subject=${applySubject}`}
              className="mt-5 inline-block text-lg font-semibold underline decoration-coral decoration-2 underline-offset-[6px]"
            >
              {site.contact.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
