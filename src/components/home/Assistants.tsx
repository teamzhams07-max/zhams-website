import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SanaAvatar } from "@/components/assistants/SanaAvatar";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FacetList } from "@/components/ui/FacetList";
import { Reveal } from "@/components/ui/Reveal";
import { assistantsPage, jassJr, sana } from "@/lib/assistants";

const cards = [
  { assistant: sana, points: ["Talks and listens", "English and Tamil", "Email, tasks and reminders"] },
  { assistant: jassJr, points: ["Books appointments by chat", "Emergency first", "Private by design"] },
];

/** Home band introducing the assistants we build, with Sana as the face of it */
export function Assistants() {
  return (
    <section aria-labelledby="assistants-title" className="pb-20 lg:pb-28">
      <div className="container-site">
        <Reveal className="grid border-2 border-ink lg:grid-cols-12">
          <div className="flex min-w-0 flex-col p-6 md:p-10 lg:col-span-8">
            <Eyebrow code={assistantsPage.code}>AI assistants &amp; chatbots</Eyebrow>
            <h2 id="assistants-title" className="display mt-5 text-[clamp(2.2rem,4.6vw,4rem)]">
              Assistants that answer, book and remember.
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-ink-soft">
              We also build chat and voice assistants for websites and apps. Sana is our own model assistant, and Naura AI,
              the assistant we built first, already works for clients as JASS JR on the JASS Hospital website.
            </p>

            <ul className="mt-8 grid gap-px border-2 border-ink bg-ink sm:grid-cols-2">
              {cards.map(({ assistant, points }) => (
                <li key={assistant.id} className="bg-paper">
                  <Link href={`${assistantsPage.href}#${assistant.id}`} className="group flex h-full flex-col p-5 hover:bg-stone md:p-6">
                    <span className="font-mono text-[0.75rem] text-ink-soft">{assistant.kind}</span>
                    <span className="heading mt-2 flex items-center justify-between gap-4 text-2xl group-hover:text-coral">
                      {assistant.name}
                      <ArrowRight
                        aria-hidden="true"
                        strokeWidth={2.25}
                        className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </span>
                    <FacetList items={points} className="mt-4 text-[0.9375rem]" />
                  </Link>
                </li>
              ))}
            </ul>

            <Button href={assistantsPage.href} variant="outline" className="mt-8 self-start" arrow>
              See what they can do
            </Button>
          </div>

          <div className="flex min-w-0 flex-col items-center justify-center gap-6 border-ink bg-violet p-10 text-paper max-lg:border-t-2 lg:col-span-4 lg:border-l-2">
            <SanaAvatar className="w-44 md:w-52" />
            <p className="max-w-[16rem] text-center font-mono text-[0.8125rem] text-paper/85">Meet Sana. She listens, thinks and answers out loud.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
