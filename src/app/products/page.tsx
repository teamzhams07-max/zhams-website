import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { SanaAvatar } from "@/components/assistants/SanaAvatar";
import { SlotDeskLogo } from "@/components/brand/SlotDeskMark";
import { Cta } from "@/components/home/Cta";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { assistantsPage, naura, sana } from "@/lib/assistants";
import { games, productsPage, zSlotDesk } from "@/lib/products";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Z-Hams' own products: Z-SlotDesk for slot booking, Naura AI and Sana assistants, and the games Alvix and Biome Fighter.",
  alternates: { canonical: `${productsPage.href}/` },
};

const done = zSlotDesk.progress.filter((step) => step.done).length;

function StatusBadge({ children, tone = "light" }: { children: string; tone?: "light" | "dark" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-pill border-2 px-3 py-0.5 font-mono text-[0.75rem] font-medium",
        tone === "light" ? "border-ink bg-paper text-ink" : "border-paper/60 text-paper",
      )}
    >
      <span className="h-2 w-2 rounded-pill bg-gold" aria-hidden="true" />
      {children}
    </span>
  );
}

// Abstract faceted artwork per game: placeholders until official art exists
const gameArt: Record<string, { ground: string; facets: { points: string; fill: string }[] }> = {
  alvix: {
    ground: "bg-violet",
    facets: [
      { points: "20,150 90,30 120,150", fill: "var(--color-coral)" },
      { points: "90,30 170,60 120,150", fill: "var(--color-magenta)" },
      { points: "120,150 170,60 200,150", fill: "var(--color-gold)" },
    ],
  },
  "biome-fighter": {
    ground: "bg-mint",
    facets: [
      { points: "10,150 60,70 110,150", fill: "var(--color-aubergine)" },
      { points: "60,70 130,20 160,110", fill: "var(--color-gold)" },
      { points: "110,150 160,110 210,150", fill: "var(--color-coral)" },
    ],
  },
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Products"
        title="What we build for ourselves."
        lead="Alongside client work, we design and build our own products: a booking platform, AI assistants and two original games. Some are live, some are still on the drawing board, and we say which is which."
      />

      <section aria-label="Our products" className="py-16 lg:py-24">
        <div className="container-site space-y-6">
          {/* Z-SlotDesk */}
          <Reveal>
            <Link href={zSlotDesk.href} className="group grid border-2 border-ink lg:grid-cols-12">
              <div className="flex min-w-0 flex-col p-6 md:p-10 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[0.8125rem] text-ink-soft">{zSlotDesk.kind}</span>
                  <StatusBadge>{zSlotDesk.status}</StatusBadge>
                </div>
                <span className="mt-5 block">
                  <SlotDeskLogo size="lg" />
                </span>
                <span className="heading mt-5 text-xl md:text-2xl">{zSlotDesk.tagline}</span>
                <span className="mt-4 max-w-2xl text-lg text-ink-soft">{zSlotDesk.summary}</span>
                <span className="mt-6 flex items-center gap-3 font-mono text-[0.8125rem] text-ink-soft">
                  <span className="h-2.5 w-32 border-2 border-ink" aria-hidden="true">
                    <span className="block h-full bg-gold" style={{ width: `${(done / zSlotDesk.progress.length) * 100}%` }} />
                  </span>
                  {done} of {zSlotDesk.progress.length} stages built
                </span>
                <span className="mt-auto inline-flex items-center gap-2 pt-10 font-semibold underline decoration-2 decoration-ink/25 underline-offset-[6px] group-hover:decoration-coral">
                  See the product
                  <ArrowRight aria-hidden="true" strokeWidth={2.25} className="h-4 w-4" />
                </span>
              </div>
              <div className="grid min-w-0 auto-rows-fr gap-px border-ink bg-ink max-lg:border-t-2 lg:col-span-5 lg:border-l-2">
                {zSlotDesk.presets.map((preset) => (
                  <span key={preset.business} className="flex items-center justify-between gap-4 bg-coral px-6 py-4 group-hover:bg-gold">
                    <span className="heading text-lg">{preset.business}</span>
                    <span className="font-mono text-[0.75rem]">{preset.slot}</span>
                  </span>
                ))}
              </div>
            </Link>
          </Reveal>

          {/* Assistants */}
          <Reveal className="grid gap-6 lg:grid-cols-2">
            <Link href={`${assistantsPage.href}#${naura.id}`} className="group flex flex-col border-2 border-ink bg-gold p-6 md:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[0.8125rem]">{naura.kind}</span>
                <StatusBadge>In use</StatusBadge>
              </div>
              <span className="mt-5 flex items-center gap-4">
                <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-pill border-2 border-ink bg-paper">
                  <Sparkles strokeWidth={2.25} className="h-6 w-6 text-magenta" />
                </span>
                <span className="display text-[clamp(2rem,3.6vw,3rem)]">{naura.name}</span>
              </span>
              <span className="mt-4 text-lg">{naura.summary}</span>
              <span className="mt-auto inline-flex items-center gap-2 pt-8 font-semibold underline decoration-2 decoration-ink/30 underline-offset-[6px] group-hover:decoration-ink">
                Meet Naura and JASS JR
                <ArrowRight aria-hidden="true" strokeWidth={2.25} className="h-4 w-4" />
              </span>
            </Link>
            <Link href={`${assistantsPage.href}#${sana.id}`} className="group flex flex-col border-2 border-ink bg-violet p-6 text-paper md:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[0.8125rem] text-paper/80">{sana.kind}</span>
                <StatusBadge tone="dark">Working model</StatusBadge>
              </div>
              <span className="mt-5 flex items-center gap-5">
                <SanaAvatar className="w-16 shrink-0" showLabel={false} />
                <span className="display text-[clamp(2rem,3.6vw,3rem)] group-hover:text-gold">{sana.name}</span>
              </span>
              <span className="mt-4 text-lg text-paper/90">{sana.tagline} Talks and listens in English and Tamil, and handles email, tasks and reminders.</span>
              <span className="mt-auto inline-flex items-center gap-2 pt-8 font-semibold underline decoration-2 decoration-paper/40 underline-offset-[6px] group-hover:decoration-gold">
                See what Sana can do
                <ArrowRight aria-hidden="true" strokeWidth={2.25} className="h-4 w-4" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Games */}
      <section aria-labelledby="games-title" className="cut-top bg-aubergine pb-20 pt-[calc(3.5vw+4rem)] text-paper lg:pb-28">
        <div className="container-site">
          <Eyebrow tone="dark">Games</Eyebrow>
          <h2 id="games-title" className="display mt-5 max-w-4xl text-[clamp(2.2rem,4.6vw,4rem)]">
            Two original games on the drawing board.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-paper/85">
            We&rsquo;re planning and designing our own games. We&rsquo;ll share more about each one as it takes shape.
          </p>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {games.map((game) => {
              const art = gameArt[game.id];
              return (
                <li key={game.id} id={game.id} className="scroll-mt-28 border-2 border-paper/30 bg-aubergine-deep">
                  <div className={cn("flex h-56 items-end justify-center border-b-2 border-paper/30 px-6 pt-6", art?.ground)}>
                    <svg aria-hidden="true" viewBox="0 0 220 150" className="h-full w-full max-w-xs">
                      {art?.facets.map((facet) => (
                        <polygon key={facet.points} points={facet.points} fill={facet.fill} stroke="var(--color-ink)" strokeWidth="3" strokeLinejoin="miter" />
                      ))}
                    </svg>
                  </div>
                  <div className="p-6 md:p-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-[0.8125rem] text-paper/70">{game.kind}</span>
                      <StatusBadge tone="dark">{game.status}</StatusBadge>
                    </div>
                    <h3 className="display mt-4 text-[clamp(2rem,3.6vw,3rem)]">{game.name}</h3>
                    <p className="mt-3 text-lg text-paper/85">{game.summary}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Cta title="Have a product idea of your own?" text="We build our own products, and we can build yours. Tell us what you have in mind." />
    </>
  );
}
