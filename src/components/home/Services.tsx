import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FacetList } from "@/components/ui/FacetList";
import { Reveal } from "@/components/ui/Reveal";
import { scenes } from "@/components/mockups/Scenes";
import { services, type Service } from "@/lib/services";
import { cn } from "@/lib/cn";

// Each service gets its own flat plane from the logo palette behind its product scene
export const sceneGround: Record<Service["scene"], string> = {
  build: "bg-gold",
  web: "bg-coral",
  support: "bg-violet",
};

export function Services() {
  const [main, ...rest] = services;
  const MainScene = scenes[main.scene];

  return (
    <section aria-labelledby="services-title" className="py-20 lg:py-28">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow>What we do</Eyebrow>
            <h2 id="services-title" className="display mt-5 text-[clamp(2.2rem,4.6vw,4rem)]">
              Three services. One team that stays after launch.
            </h2>
          </div>
          <p className="text-lg text-ink-soft lg:col-span-4">
            Most clients start with one and grow into the others. The same people who build your product look after it.
          </p>
        </div>

        {/* Main activity: full width */}
        <Reveal className="mt-14 grid border-2 border-ink lg:grid-cols-2">
          <div className="flex min-w-0 flex-col p-6 md:p-10">
            <p className="font-mono text-[0.8125rem] text-ink-soft">{main.code} · main activity</p>
            <h3 className="heading mt-3 text-3xl md:text-4xl">{main.name}</h3>
            <p className="mt-4 max-w-lg text-lg text-ink-soft">{main.summary}</p>
            <FacetList items={main.includes} columns={2} className="mt-6" />
            <Button href={main.href} variant="outline" className="mt-10 self-start" arrow>
              Explore {main.name.toLowerCase()}
            </Button>
          </div>
          <div className={cn("flex min-w-0 items-center justify-center border-ink p-6 max-lg:border-t-2 md:p-10 lg:border-l-2", sceneGround[main.scene])}>
            <MainScene className="w-full max-w-md" />
          </div>
        </Reveal>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {rest.map((service, index) => {
            const Scene = scenes[service.scene];
            return (
              <Reveal key={service.slug} delay={index * 80} className="flex min-w-0 flex-col border-2 border-ink">
                <div className={cn("flex h-72 items-center justify-center border-b-2 border-ink p-6 md:h-80 md:p-10", sceneGround[service.scene])}>
                  <Scene className="w-full max-w-sm" />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-10">
                  <p className="font-mono text-[0.8125rem] text-ink-soft">{service.code}</p>
                  <h3 className="heading mt-3 text-3xl">{service.name}</h3>
                  <p className="mt-4 text-lg text-ink-soft">{service.summary}</p>
                  <FacetList items={service.includes} columns={2} className="mt-6" />
                  <Button href={service.href} variant="outline" className="mt-10 self-start" arrow>
                    Explore {service.name.toLowerCase()}
                  </Button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
