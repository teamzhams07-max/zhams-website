import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Cta } from "@/components/home/Cta";
import { sceneGround } from "@/components/home/Services";
import { scenes } from "@/components/mockups/Scenes";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FacetList } from "@/components/ui/FacetList";
import { Faq } from "@/components/ui/Faq";
import { PageHeader } from "@/components/ui/PageHeader";
import { getService, services } from "@/lib/services";
import { cn } from "@/lib/cn";

// Static export: only these three pages exist
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.intro,
    alternates: { canonical: `${service.href}/` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const Scene = scenes[service.scene];
  const others = services.filter((other) => other.slug !== service.slug);

  return (
    <>
      <PageHeader
        eyebrow={service.name}
        code={service.code}
        title={service.headline}
        lead={service.intro}
        aside={
          <div className={cn("flex items-center justify-center border-2 border-ink p-6 md:p-10", sceneGround[service.scene])}>
            <Scene className="w-full max-w-sm" />
          </div>
        }
      >
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Button href="/contact" size="lg">
            Start a project
          </Button>
          <Button href="#faq" variant="text">
            Common questions
          </Button>
        </div>
      </PageHeader>

      {/* What we build / design / cover */}
      <section aria-labelledby="offer-title" className="py-20 lg:py-28">
        <div className="container-site">
          <Eyebrow>{service.offerTitle}</Eyebrow>
          <h2 id="offer-title" className="sr-only">
            {service.offerTitle}
          </h2>
          <ul className="mt-8 grid gap-px border-2 border-ink bg-ink sm:grid-cols-2">
            {service.offer.map((item, index) => (
              <li key={item.title} className="bg-paper p-6 md:p-10">
                <span className="font-mono text-[0.8125rem] text-ink-soft">0{index + 1}</span>
                <h3 className="heading mt-3 text-2xl md:text-3xl">{item.title}</h3>
                <p className="mt-3 text-lg text-ink-soft">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Deliverables and a typical timeline, on the aubergine plane */}
      <section aria-labelledby="deliverables-title" className="cut-top bg-aubergine pb-20 pt-[calc(3.5vw+4rem)] text-paper lg:pb-28">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow tone="dark">What you get</Eyebrow>
            <h2 id="deliverables-title" className="display mt-5 text-[clamp(2rem,4vw,3.5rem)]">
              Everything handed over, nothing held back.
            </h2>
            <FacetList items={service.deliverables} markClassName="text-gold" className="mt-8 gap-y-3 text-lg" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow tone="dark">A typical timeline</Eyebrow>
            <ol className="mt-8 border-t-2 border-paper/25">
              {service.timeline.map((step, index) => (
                <li key={step.phase} className="flex items-baseline gap-6 border-b-2 border-paper/25 py-5">
                  <span className="display w-10 text-3xl text-gold" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="heading flex-1 text-xl md:text-2xl">{step.phase}</span>
                  <span className="font-mono text-[0.875rem] text-paper/75">{step.duration}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-paper/70">Every project is different. Your proposal gives exact dates.</p>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section aria-labelledby="tools-title" className="border-b-2 border-ink py-16 lg:py-20">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <Eyebrow>Tools we use</Eyebrow>
            <h2 id="tools-title" className="heading mt-4 text-2xl md:text-3xl">
              Proven tools, chosen for your project, not our habits.
            </h2>
          </div>
          <ul className="flex flex-wrap gap-3 lg:col-span-8">
            {service.tools.map((tool) => (
              <li key={tool} className="border-2 border-ink px-4 py-2 font-mono text-[0.875rem]">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-title" className="py-20 lg:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Questions</Eyebrow>
            <h2 id="faq-title" className="display mt-5 text-[clamp(2rem,3.6vw,3.25rem)]">
              Asked before you ask.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={service.faqs} />
          </div>
        </div>
      </section>

      {/* The other two services */}
      <section aria-labelledby="related-title" className="pb-20 lg:pb-28">
        <div className="container-site">
          <h2 id="related-title" className="font-mono text-[0.8125rem] text-ink-soft">
            Also from Z-Hams
          </h2>
          <ul className="mt-4 grid border-2 border-ink md:grid-cols-2">
            {others.map((other) => (
              <li key={other.slug} className="border-ink max-md:border-b-2 max-md:last:border-b-0 md:odd:border-r-2">
                <Link href={other.href} className="group flex items-center justify-between gap-6 p-6 hover:bg-stone md:p-8">
                  <span>
                    <span className="block font-mono text-[0.8125rem] text-ink-soft">{other.code}</span>
                    <span className="heading mt-2 block text-2xl group-hover:text-coral">{other.name}</span>
                    <span className="mt-2 block text-ink-soft">{other.short}</span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={2.25}
                    className="h-6 w-6 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta />
    </>
  );
}
