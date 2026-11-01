import type { ReactNode } from "react";
import { PageHeader } from "./PageHeader";

type LegalPageProps = {
  title: string;
  updated: string;
  sections: { heading: string; body: ReactNode }[];
};

/** Plain, readable layout for policy pages. */
export function LegalPage({ title, updated, sections }: LegalPageProps) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={title} lead={`Last updated ${updated}.`} />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <nav aria-label="On this page" className="lg:col-span-3">
            <ol className="space-y-2 font-mono text-[0.8125rem] lg:sticky lg:top-28">
              {sections.map((section, index) => (
                <li key={section.heading}>
                  <a href={`#s${index + 1}`} className="text-ink-soft hover:text-coral">
                    {index + 1}. {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="max-w-3xl space-y-12 lg:col-span-8 lg:col-start-5">
            {sections.map((section, index) => (
              <section key={section.heading} id={`s${index + 1}`} aria-labelledby={`s${index + 1}-title`}>
                <h2 id={`s${index + 1}-title`} className="heading border-b-2 border-ink pb-3 text-2xl">
                  {index + 1}. {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-lg text-ink-soft [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_a]:decoration-coral [&_a]:underline-offset-4">
                  {section.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
