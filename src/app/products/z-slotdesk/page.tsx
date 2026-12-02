import type { Metadata } from "next";
import { Check } from "lucide-react";
import { SlotDeskLogo, SlotDeskMark } from "@/components/brand/SlotDeskMark";
import { Cta } from "@/components/home/Cta";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { zSlotDesk } from "@/lib/products";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Z-SlotDesk: slot booking with advance payment and WhatsApp",
  description: zSlotDesk.summary,
  alternates: { canonical: `${zSlotDesk.href}/` },
};

const done = zSlotDesk.progress.filter((step) => step.done).length;

/** A drawn booking ticket, as customers will receive it. Decorative. */
function TicketMock() {
  // A fixed pattern standing in for the QR code
  const qr = "1110111010100101110110011101011100101101100110111101001011101101110011011";
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-sm border-2 border-ink bg-paper text-ink">
      <div className="flex items-center justify-between border-b-2 border-ink bg-ink px-4 py-3 text-paper">
        <span className="heading text-lg">Green Arena Turf</span>
        <span className="rounded-pill bg-gold px-2.5 py-0.5 font-mono text-[0.6875rem] font-medium text-ink">ADVANCE PAID</span>
      </div>
      <div className="grid grid-cols-[1fr_auto] gap-4 p-4">
        <dl className="space-y-2 text-[0.875rem]">
          <div>
            <dt className="font-mono text-[0.6875rem] text-ink-soft">Booking</dt>
            <dd className="font-mono text-lg font-medium">TRF-7K3P9Q</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.6875rem] text-ink-soft">Football 5s · Turf A</dt>
            <dd className="font-semibold">Sat 12 Dec · 7:00–9:00 pm</dd>
          </div>
          <div className="flex gap-6">
            <div>
              <dt className="font-mono text-[0.6875rem] text-ink-soft">Paid</dt>
              <dd className="font-semibold">₹600</dd>
            </div>
            <div>
              <dt className="font-mono text-[0.6875rem] text-ink-soft">Balance</dt>
              <dd className="font-semibold">₹1,800</dd>
            </div>
          </div>
        </dl>
        <div className="grid h-24 w-24 grid-cols-9 border-2 border-ink bg-white p-1.5">
          {Array.from({ length: 81 }, (_, index) => (
            <span key={index} className={qr[index % qr.length] === "1" ? "bg-ink" : "bg-white"} />
          ))}
        </div>
      </div>
      <div className="flex gap-2 border-t-2 border-dashed border-ink/40 p-4">
        <span className="flex-1 rounded-pill border-2 border-ink bg-coral py-1.5 text-center text-[0.8125rem] font-semibold">
          Pay balance
        </span>
        <span className="flex-1 rounded-pill border-2 border-ink py-1.5 text-center text-[0.8125rem] font-semibold">Directions</span>
      </div>
    </div>
  );
}

export default function SlotDeskPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b-2 border-ink">
        <div className="container-site grid gap-10 py-14 md:py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Eyebrow code={zSlotDesk.status}>A Z-Hams product</Eyebrow>
            <h1 className="mt-6">
              <SlotDeskLogo size="lg" />
            </h1>
            <p className="display mt-6 text-[clamp(1.9rem,3.6vw,3.25rem)]">{zSlotDesk.tagline}</p>
            <p className="mt-6 max-w-2xl text-lg text-ink-soft md:text-xl">{zSlotDesk.summary}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Button href="/contact" size="lg">
                Be an early client
              </Button>
              <Button href="#progress" variant="text">
                Where it&rsquo;s up to
              </Button>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <div className="flex items-center justify-center border-2 border-ink bg-gold p-8 md:p-12">
              <TicketMock />
            </div>
          </div>
        </div>
      </section>

      {/* Business types */}
      <section aria-labelledby="presets-title" className="py-20 lg:py-28">
        <div className="container-site">
          <Eyebrow>Built for</Eyebrow>
          <h2 id="presets-title" className="display mt-5 max-w-4xl text-[clamp(2.2rem,4.6vw,4rem)]">
            One product. It speaks each business&rsquo;s language.
          </h2>
          <p className="mt-5 max-w-3xl text-lg text-ink-soft">
            A turf books courts for players; a clinic books doctors for patients. Z-SlotDesk switches its words, booking
            questions, messages and website copy to match, with no new code.
          </p>
          <div className="mt-10 overflow-x-auto border-2 border-ink">
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <thead className="bg-aubergine text-paper">
                <tr>
                  {["Business", "Books a…", "Services", "Typical slot"].map((head) => (
                    <th key={head} scope="col" className="px-5 py-3 font-mono text-[0.8125rem] font-medium">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {zSlotDesk.presets.map((preset) => (
                  <tr key={preset.business} className="border-t-2 border-ink">
                    <th scope="row" className="heading px-5 py-4 text-lg">
                      {preset.business}
                    </th>
                    <td className="px-5 py-4">{preset.resource}</td>
                    <td className="px-5 py-4 text-ink-soft">{preset.services}</td>
                    <td className="px-5 py-4 font-mono text-[0.875rem]">{preset.slot}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Features */}
      <section aria-labelledby="features-title" className="cut-top bg-stone pb-20 pt-[calc(3.5vw+4rem)] lg:pb-28">
        <div className="container-site">
          <Eyebrow>What it does</Eyebrow>
          <h2 id="features-title" className="display mt-5 max-w-4xl text-[clamp(2.2rem,4.6vw,4rem)]">
            From the first tap to check-in at the gate.
          </h2>
          <ul className="mt-12 grid gap-px border-2 border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
            {zSlotDesk.features.map((feature, index) => (
              <li key={feature.title} className="bg-paper p-6 md:p-8">
                <span className="font-mono text-[0.8125rem] text-ink-soft">0{index + 1}</span>
                <h3 className="heading mt-3 text-xl">{feature.title}</h3>
                <p className="mt-2 text-ink-soft">{feature.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ownership + progress, on the aubergine plane */}
      <section id="progress" aria-labelledby="progress-title" className="scroll-mt-24 bg-aubergine py-20 text-paper lg:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow tone="dark">Yours, not ours</Eyebrow>
            <p className="display mt-5 text-[clamp(1.8rem,3.4vw,3rem)]">Your accounts. Your money. Your data.</p>
            <p className="mt-6 text-lg text-paper/85">{zSlotDesk.ownership}</p>
            <SlotDeskMark className="mt-10 h-20 w-20" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow tone="dark">Build progress</Eyebrow>
            <h2 id="progress-title" className="heading mt-4 text-2xl md:text-3xl">
              {done} of {zSlotDesk.progress.length} stages built
            </h2>
            <div className="mt-5 h-3 border-2 border-paper/60" aria-hidden="true">
              <div className="h-full bg-gold" style={{ width: `${(done / zSlotDesk.progress.length) * 100}%` }} />
            </div>
            <ol className="mt-8 border-t-2 border-paper/25">
              {zSlotDesk.progress.map((step, index) => (
                <li key={step.phase} className="flex items-center gap-4 border-b-2 border-paper/25 py-4">
                  <span
                    className={cn(
                      "grid h-7 w-7 shrink-0 place-items-center rounded-pill border-2",
                      step.done ? "border-gold bg-gold text-ink" : "border-paper/40 font-mono text-[0.75rem] text-paper/70",
                    )}
                  >
                    {step.done ? <Check aria-hidden="true" strokeWidth={3} className="h-4 w-4" /> : index + 1}
                  </span>
                  <span className={cn("flex-1", step.done ? "font-semibold" : "text-paper/80")}>{step.phase}</span>
                  <span className="font-mono text-[0.75rem] text-paper/70">{step.done ? "Built" : index === done ? "Next" : "Planned"}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Cta
        title="Run a turf, cafe, gym or clinic?"
        text="Z-SlotDesk is still being built. Talk to us now and help shape it as one of the first businesses to use it."
      />
    </>
  );
}
