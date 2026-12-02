import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SlotDeskLogo } from "@/components/brand/SlotDeskMark";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { interiorPage } from "@/lib/interior";
import { games, productsPage, zSlotDesk } from "@/lib/products";

function More({ children }: { children: string }) {
  return (
    <span className="mt-auto inline-flex items-center gap-2 pt-8 font-semibold underline decoration-2 decoration-ink/25 underline-offset-[6px] group-hover:decoration-coral">
      {children}
      <ArrowRight aria-hidden="true" strokeWidth={2.25} className="h-4 w-4" />
    </span>
  );
}

/** Home: our own products, games in design, and interior design */
export function Beyond() {
  return (
    <section aria-labelledby="beyond-title" className="pb-20 lg:pb-28">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow>Also from Z-Hams</Eyebrow>
            <h2 id="beyond-title" className="display mt-5 text-[clamp(2.2rem,4.6vw,4rem)]">
              Our own products, games and spaces.
            </h2>
          </div>
          <p className="text-lg text-ink-soft lg:col-span-4">
            Alongside client software, we build products of our own, design games, and plan interiors.
          </p>
        </div>

        <Reveal className="mt-12 grid gap-px border-2 border-ink bg-ink lg:grid-cols-3">
          <Link href={zSlotDesk.href} className="group flex flex-col bg-paper p-6 hover:bg-stone md:p-8">
            <span className="font-mono text-[0.8125rem] text-ink-soft">Product · {zSlotDesk.status}</span>
            <span className="mt-4">
              <SlotDeskLogo />
            </span>
            <span className="mt-4 text-ink-soft">{zSlotDesk.tagline}</span>
            <More>See Z-SlotDesk</More>
          </Link>

          <Link href={`${productsPage.href}#${games[0].id}`} className="group flex flex-col bg-aubergine p-6 text-paper md:p-8">
            <span className="font-mono text-[0.8125rem] text-paper/75">Games · Planning &amp; design</span>
            <span className="mt-4 flex flex-col">
              {games.map((game) => (
                <span key={game.id} className="display text-[clamp(1.8rem,3vw,2.5rem)] group-hover:text-gold">
                  {game.name}
                </span>
              ))}
            </span>
            <span className="mt-4 text-paper/85">Two original games we&rsquo;re planning and designing in-house.</span>
            <span className="mt-auto inline-flex items-center gap-2 pt-8 font-semibold underline decoration-2 decoration-paper/40 underline-offset-[6px] group-hover:decoration-gold">
              Our games
              <ArrowRight aria-hidden="true" strokeWidth={2.25} className="h-4 w-4" />
            </span>
          </Link>

          <Link href={interiorPage.href} className="group flex flex-col bg-paper p-6 hover:bg-stone md:p-8">
            <span className="font-mono text-[0.8125rem] text-ink-soft">Service</span>
            <span className="heading mt-4 text-3xl group-hover:text-coral">{interiorPage.name}</span>
            <span className="mt-4 text-ink-soft">{interiorPage.short}</span>
            <More>Plan your space</More>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
