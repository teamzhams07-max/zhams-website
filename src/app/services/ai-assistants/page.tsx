import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ExternalLink, Sparkles } from "lucide-react";
import { JassJrScreen, SanaScreen } from "@/components/assistants/AssistantScreens";
import { SanaAvatar } from "@/components/assistants/SanaAvatar";
import { Cta } from "@/components/home/Cta";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FacetList } from "@/components/ui/FacetList";
import { Faq } from "@/components/ui/Faq";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { assistantsPage, jassJr, naura, sana, type Assistant } from "@/lib/assistants";
import type { Faq as FaqItem } from "@/lib/services";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "AI assistants and chatbots",
  description:
    "Z-Hams builds chat and voice assistants for businesses: booking, forms, customer questions, English and Tamil. Meet Sana, our model assistant, and JASS JR, our Naura AI adapted for JASS Hospital.",
  alternates: { canonical: `${assistantsPage.href}/` },
};

const approaches = [
  {
    name: "Scripted",
    example: "Like JASS JR",
    text: "Every answer is written in advance and approved by you. It can't make things up, costs nothing per chat to run, and conversations can stay entirely on the visitor's device.",
    bestFor: ["Hospitals, clinics and regulated businesses", "Bookings, enquiries and forms", "Questions with known answers"],
  },
  {
    name: "AI-powered",
    example: "Like Sana",
    text: "Built on a large language model, it understands open questions in your customer's own words and can take actions: search, draft, schedule. We fence it in with your information and clear rules.",
    bestFor: ["Open-ended questions and support", "Assistants that act on email, calendars or your data", "Teams who want an assistant for themselves"],
  },
];

const features: { title: string; text: string }[] = [
  { title: "Answers about your business", text: "Services, prices, timings and policies, in your words." },
  { title: "Bookings and leads", text: "Collects the details and sends them straight to your team." },
  { title: "Forms as a conversation", text: "One question at a time instead of a page of empty fields." },
  { title: "Voice in, voice out", text: "Customers can talk instead of typing and hear the replies." },
  { title: "Tamil, English and more", text: "Replies in the language your customer uses." },
  { title: "WhatsApp, email and calendars", text: "Hands off to the tools you and your customers already use." },
  { title: "A person when it matters", text: "Knows its limits and passes urgent or complex cases to your team." },
  { title: "A character of its own", text: "A name, a face and a voice that fit your brand, like Sana." },
];

const timeline = [
  { phase: "Questions & script", duration: "1 week" },
  { phase: "Character & conversation design", duration: "1–2 weeks" },
  { phase: "Build & connect", duration: "2–4 weeks" },
  { phase: "Test with real questions", duration: "1 week" },
];

const deliverables = [
  "A written list of everything it can and can't answer",
  "The assistant on your website, app or both",
  "Connections to your booking, email or WhatsApp",
  "An easy way to update its answers",
  "A month of tuning after launch",
];

const faqs: FaqItem[] = [
  {
    q: "Will it give customers wrong answers?",
    a: "A scripted assistant only says what you've approved. An AI-powered one is limited to your information and rules, tested against real questions before launch, and told to hand over to a person when it isn't sure.",
  },
  {
    q: "Is our customers' data safe?",
    a: "We design for the least data possible. JASS JR keeps chats in the visitor's own browser and sends bookings only to the hospital. For AI-powered assistants we explain exactly what is sent where before we build.",
  },
  {
    q: "Can it speak Tamil?",
    a: "Yes. Sana understands and replies in Tamil, including Tanglish, and reads her replies aloud. We can do the same for your customers, in the languages they use.",
  },
  {
    q: "What does it cost to run?",
    a: "A scripted assistant has no running cost beyond normal hosting. An AI-powered one pays per conversation to the AI provider; we estimate it from your expected traffic before you decide.",
  },
  {
    q: "Can you add an assistant to our existing website or app?",
    a: "Yes. It sits on top of what you already have, like JASS JR does on every page of the JASS Hospital site, without rebuilding anything.",
  },
];

function AssistantFeature({
  assistant,
  visual,
  links,
  flip,
}: {
  assistant: Assistant;
  visual: ReactNode;
  links: ReactNode;
  flip?: boolean;
}) {
  return (
    <article aria-labelledby={`${assistant.id}-title`} id={assistant.id} className="scroll-mt-28">
      <div className="grid border-2 border-ink bg-aubergine text-paper lg:grid-cols-12">
        <div className={cn("flex min-w-0 flex-col p-6 md:p-10 lg:col-span-6", flip && "lg:order-2")}>
          <p className="font-mono text-[0.8125rem] text-paper/70">{assistant.kind}</p>
          <h3 id={`${assistant.id}-title`} className="display mt-4 text-[clamp(2.4rem,5vw,4.25rem)]">
            {assistant.name}
          </h3>
          <p className="heading mt-3 text-xl text-gold md:text-2xl">{assistant.tagline}</p>
          <p className="mt-5 max-w-xl text-lg text-paper/85">{assistant.summary}</p>
          <dl className="mt-8 grid max-w-xl grid-cols-2 border-t-2 border-paper/25">
            {assistant.facts.map((fact) => (
              <div key={fact.term} className="border-b-2 border-paper/25 py-3 pr-4">
                <dt className="font-mono text-[0.8125rem] text-paper/60">{fact.term}</dt>
                <dd className="mt-1 font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">{links}</div>
        </div>
        <div
          className={cn(
            "flex min-w-0 items-center justify-center border-paper/25 p-6 max-lg:border-t-2 md:p-10 lg:col-span-6",
            flip ? "lg:order-1 lg:border-r-2" : "lg:border-l-2",
          )}
        >
          {visual}
        </div>
      </div>

      <h4 className="sr-only">What {assistant.name} can do</h4>
      <ul className="grid gap-px border-2 border-t-0 border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
        {assistant.capabilities.map((item, index) => (
          <li key={item.title} className="bg-paper p-6">
            <span className="font-mono text-[0.8125rem] text-ink-soft">0{index + 1}</span>
            <p className="heading mt-2 text-xl">{item.title}</p>
            <p className="mt-2 text-ink-soft">{item.text}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function AssistantsPage() {
  return (
    <>
      <PageHeader
        eyebrow="AI assistants & chatbots"
        code={assistantsPage.code}
        title="Assistants that answer, book and remember, day and night."
        lead="We design and build chat and voice assistants for websites and apps: they answer customer questions, take bookings, fill in forms and hand over to your team when it matters. In English, Tamil, or both."
        aside={
          <div className="flex flex-col items-center justify-center gap-8 border-2 border-ink bg-violet px-6 py-12 text-paper md:py-16">
            <SanaAvatar className="w-48 md:w-56" />
            <p className="max-w-xs text-center font-mono text-[0.8125rem] text-paper/85">
              Sana, our model assistant. She listens, thinks, and answers out loud.
            </p>
          </div>
        }
      >
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Button href="/contact" size="lg">
            Build an assistant
          </Button>
          <Button href="#built" variant="text">
            Meet Sana, Naura and JASS JR
          </Button>
        </div>
      </PageHeader>

      {/* The two assistants we've built */}
      <section id="built" aria-labelledby="built-title" className="scroll-mt-24 py-20 lg:py-28">
        <div className="container-site">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow>Built by Z-Hams</Eyebrow>
              <h2 id="built-title" className="display mt-5 text-[clamp(2.2rem,4.6vw,4rem)]">
                Our assistants, and the jobs they do.
              </h2>
            </div>
            <p className="text-lg text-ink-soft lg:col-span-4">
              Sana is our own model, built to show how far an AI assistant can go. Naura AI is the assistant we adapt for
              clients, like JASS JR, which works for a hospital where every answer has to be right.
            </p>
          </div>

          <div className="mt-14 space-y-16 lg:space-y-20">
            <Reveal>
              <AssistantFeature
                assistant={sana}
                visual={<SanaScreen className="w-full max-w-md" />}
                links={
                  <Button href="/contact" variant="outline" tone="dark" arrow>
                    Ask for a live demo
                  </Button>
                }
              />
            </Reveal>
            {/* Naura AI: the original assistant JASS JR is adapted from */}
            <Reveal>
              <div id={naura.id} className="grid scroll-mt-28 border-2 border-ink lg:grid-cols-12">
                <div className="flex items-center gap-4 border-ink bg-gold p-6 max-lg:border-b-2 md:p-10 lg:col-span-4 lg:border-r-2">
                  <span aria-hidden="true" className="grid h-16 w-16 shrink-0 place-items-center rounded-pill border-2 border-ink bg-paper">
                    <Sparkles strokeWidth={2.25} className="h-7 w-7 text-magenta" />
                  </span>
                  <div>
                    <p className="font-mono text-[0.8125rem]">{naura.kind}</p>
                    <h3 className="display mt-1 text-[clamp(2rem,3.6vw,3rem)]">{naura.name}</h3>
                  </div>
                </div>
                <div className="p-6 md:p-10 lg:col-span-8">
                  <p className="text-lg text-ink-soft">{naura.summary}</p>
                  <p className="mt-5 font-mono text-[0.8125rem] text-ink-soft">Versions in use</p>
                  <FacetList items={naura.versions} markClassName="text-coral" className="mt-2" />
                </div>
              </div>
            </Reveal>
            <Reveal>
              <AssistantFeature
                assistant={jassJr}
                flip
                visual={<JassJrScreen />}
                links={
                  <>
                    <a
                      href={jassJr.url}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex h-11 items-center gap-2.5 border-2 border-paper/70 px-5 font-semibold transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                    >
                      Try it on jasshospital.in
                      <ExternalLink aria-hidden="true" strokeWidth={2.25} className="h-4 w-4" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                    {jassJr.caseStudy ? (
                      <Button href={jassJr.caseStudy} variant="text" tone="dark">
                        The website case study
                      </Button>
                    ) : null}
                  </>
                }
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Scripted or AI-powered */}
      <section aria-labelledby="approach-title" className="cut-top bg-stone pb-20 pt-[calc(3.5vw+4rem)] lg:pb-28">
        <div className="container-site">
          <Eyebrow>Choosing the right kind</Eyebrow>
          <h2 id="approach-title" className="display mt-5 max-w-4xl text-[clamp(2.2rem,4.6vw,4rem)]">
            Scripted or AI-powered? We&rsquo;ll help you pick.
          </h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {approaches.map((approach) => (
              <div key={approach.name} className="flex flex-col border-2 border-ink bg-paper p-6 md:p-10">
                <p className="font-mono text-[0.8125rem] text-ink-soft">{approach.example}</p>
                <h3 className="heading mt-3 text-3xl md:text-4xl">{approach.name}</h3>
                <p className="mt-4 text-lg text-ink-soft">{approach.text}</p>
                <p className="mt-8 font-mono text-[0.8125rem] text-ink-soft">Best for</p>
                <FacetList items={approach.bestFor} markClassName="text-coral" className="mt-3" />
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-lg text-ink-soft">
            Many assistants mix both: scripted answers for bookings and emergencies, AI for everything else.
          </p>
        </div>
      </section>

      {/* What we can build in */}
      <section aria-labelledby="features-title" className="py-20 lg:py-28">
        <div className="container-site">
          <Eyebrow>What yours can do</Eyebrow>
          <h2 id="features-title" className="display mt-5 max-w-4xl text-[clamp(2.2rem,4.6vw,4rem)]">
            Pick what your customers need.
          </h2>
          <ul className="mt-12 grid gap-px border-2 border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <li key={feature.title} className="bg-paper p-6 md:p-8">
                <svg aria-hidden="true" viewBox="0 0 12 12" className="h-4 w-4">
                  <polygon points="0,12 12,0 12,12" fill="var(--color-coral)" />
                </svg>
                <h3 className="heading mt-4 text-xl">{feature.title}</h3>
                <p className="mt-2 text-ink-soft">{feature.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Deliverables and timeline, on the aubergine plane */}
      <section aria-labelledby="deliverables-title" className="cut-top bg-aubergine pb-20 pt-[calc(3.5vw+4rem)] text-paper lg:pb-28">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow tone="dark">What you get</Eyebrow>
            <h2 id="deliverables-title" className="display mt-5 text-[clamp(2rem,4vw,3.5rem)]">
              An assistant you understand and control.
            </h2>
            <FacetList items={deliverables} markClassName="text-gold" className="mt-8 gap-y-3 text-lg" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow tone="dark">A typical timeline</Eyebrow>
            <ol className="mt-8 border-t-2 border-paper/25">
              {timeline.map((step, index) => (
                <li key={step.phase} className="flex items-baseline gap-6 border-b-2 border-paper/25 py-5">
                  <span className="display w-10 text-3xl text-gold" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="heading flex-1 text-xl md:text-2xl">{step.phase}</span>
                  <span className="font-mono text-[0.875rem] text-paper/75">{step.duration}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-paper/70">A simple scripted assistant can be faster. Your proposal gives exact dates.</p>
          </div>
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
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <Cta
        title="Want an assistant like Sana or JASS JR?"
        text="Tell us who it should help and what it should handle. We'll suggest the right kind and send a written quote."
      />
    </>
  );
}
