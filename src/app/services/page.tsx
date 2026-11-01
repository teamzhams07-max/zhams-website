import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Cta } from "@/components/home/Cta";
import { sceneGround } from "@/components/home/Services";
import { scenes } from "@/components/mockups/Scenes";
import { FacetList } from "@/components/ui/FacetList";
import { PageHeader } from "@/components/ui/PageHeader";
import { services } from "@/lib/services";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Services",
  description: "Custom software development, web design, and software support and maintenance, from Z-Hams in Chennai.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Three services, one team from start to finish."
        lead="Each matches one of our registered business activities. Most clients start with one and grow into the others, and the people who build your product are the ones who look after it."
      />

      <section aria-label="Our services" className="py-16 lg:py-24">
        <ol className="container-site space-y-6">
          {services.map((service, index) => {
            const Scene = scenes[service.scene];
            return (
              <li key={service.slug} className="grid border-2 border-ink lg:grid-cols-12">
                <Link
                  href={service.href}
                  className="group flex min-w-0 flex-col p-6 md:p-10 lg:col-span-7"
                >
                  <span className="font-mono text-[0.8125rem] text-ink-soft">
                    0{index + 1} · {service.code}
                  </span>
                  <span className="display mt-4 text-[clamp(2rem,3.6vw,3.25rem)] group-hover:text-coral">
                    {service.name}
                  </span>
                  <span className="mt-4 max-w-xl text-lg text-ink-soft">{service.summary}</span>
                  <FacetList items={service.includes} columns={2} className="mt-6" />
                  <span className="mt-10 inline-flex items-center gap-2 font-semibold underline decoration-2 decoration-ink/25 underline-offset-[6px] group-hover:decoration-coral">
                    How we do {service.name.toLowerCase()}
                    <ArrowRight aria-hidden="true" strokeWidth={2.25} className="h-4 w-4" />
                  </span>
                </Link>
                <div
                  className={cn(
                    "flex min-w-0 items-center justify-center border-ink p-6 max-lg:border-t-2 md:p-10 lg:col-span-5 lg:border-l-2",
                    sceneGround[service.scene],
                  )}
                >
                  <Scene className="w-full max-w-sm" />
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <Cta title="Not sure which one you need?" text="Tell us the problem. We'll tell you which service fits, or if none of them does." />
    </>
  );
}
