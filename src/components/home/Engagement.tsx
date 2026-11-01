import { Eyebrow } from "@/components/ui/Eyebrow";

const steps = [
  {
    title: "Intro call",
    text: "Thirty minutes, free. Tell us the problem and we'll tell you honestly whether we're the right team.",
    outcome: "a straight answer",
  },
  {
    title: "Proposal",
    text: "Scope, price and timeline in writing, agreed before any work starts.",
    outcome: "fixed-scope proposal",
  },
  {
    title: "Design & build",
    text: "Two-week sprints. You see working software at the end of every one, not just slides.",
    outcome: "a demo every sprint",
  },
  {
    title: "Launch",
    text: "We release to the App Store, Play Store or your servers, then hand everything over.",
    outcome: "code, docs and access",
  },
  {
    title: "Support",
    text: "An optional monthly plan: updates, fixes, monitoring and small improvements.",
    outcome: "support plan · 62013",
  },
];

const promises = [
  "Price and scope agreed in writing before we start.",
  "Working software to review every two weeks.",
  "Your code lives in your repository from day one.",
  "A founder is accountable for your project.",
];

export function Engagement() {
  return (
    <>
      <section aria-labelledby="engagement-title" className="py-20 lg:py-28">
        <div className="container-site">
          <Eyebrow>How a project runs</Eyebrow>
          <h2 id="engagement-title" className="display mt-5 max-w-4xl text-[clamp(2.2rem,4.6vw,4rem)]">
            No surprises, from first call to five years later.
          </h2>

          <ol className="mt-14 grid gap-0 border-t-2 border-ink md:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col border-b-2 border-ink py-8 md:px-6 md:max-lg:odd:pl-0 md:max-lg:even:border-l-2 lg:border-b-0 lg:border-r-2 lg:px-6 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
              >
                <span className="display text-5xl text-coral" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="heading mt-6 text-xl">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-3 flex-1 text-ink-soft">{step.text}</p>
                <p className="mt-6 font-mono text-[0.8125rem]">→ {step.outcome}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What clients can hold us to: a gold plane cut on the logo's angle */}
      <section aria-labelledby="promises-title" className="cut-top bg-gold pb-16 pt-[calc(3.5vw+3.5rem)] lg:pb-20">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <h2 id="promises-title" className="display text-[clamp(2rem,3.6vw,3.25rem)] lg:col-span-4">
            What you can hold us to.
          </h2>
          <ul className="grid gap-px border-2 border-ink bg-ink sm:grid-cols-2 lg:col-span-8">
            {promises.map((promise) => (
              <li key={promise} className="heading bg-gold p-6 text-xl md:p-8 md:text-2xl">
                {promise}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
