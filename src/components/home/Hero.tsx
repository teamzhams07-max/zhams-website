import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroMark } from "@/components/brand/HeroMark";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { services } from "@/lib/services";
import { teamSize } from "@/lib/team";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b-2 border-ink">
      <div className="container-site grid items-center gap-10 py-12 md:py-16 lg:min-h-[min(46rem,calc(100svh-10rem))] lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <Eyebrow>Software studio · Chennai, India</Eyebrow>
          <h1 id="hero-title" className="display mt-6 text-[clamp(2.5rem,5.4vw,5.25rem)]">
            We build the software your business runs on.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-soft md:text-xl">
            Custom apps, websites and long-term support, from a {teamSize}-person team led by its three founders.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Button href="/contact" size="lg">
              Start a project
            </Button>
            <Button href="/work" variant="text">
              See our work
            </Button>
          </div>
        </div>

        {/* The logo assembles itself; a hatched plane on the logo's angle sits behind it */}
        <div className="relative mx-auto h-[19rem] w-full max-w-md sm:h-[24rem] lg:col-span-5 lg:h-[34rem]">
          <div
            aria-hidden="true"
            className="absolute inset-y-6 left-1/2 w-[70%] -translate-x-[40%] bg-stone text-gold-deep hatch [clip-path:polygon(22%_0,100%_0,78%_100%,0_100%)]"
          />
          <HeroMark className="relative mx-auto aspect-[451/735] h-full" />
        </div>
      </div>

      {/* The three registered activities, as an index into the services */}
      <ul className="container-site grid border-t-2 border-ink md:grid-cols-3">
        {services.map((service) => (
          <li key={service.slug} className="border-ink max-md:border-b-2 max-md:last:border-b-0 md:border-r-2 md:last:border-r-0">
            <Link
              href={service.href}
              className="group flex items-center justify-between gap-4 py-5 md:px-6 md:first-of-type:pl-0"
            >
              <span>
                <span className="block font-mono text-[0.8125rem] text-ink-soft">{service.code}</span>
                <span className="heading mt-1 block text-lg group-hover:text-coral">{service.name}</span>
              </span>
              <ArrowRight
                aria-hidden="true"
                strokeWidth={2.25}
                className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
