import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";
import { founders, teamSize } from "@/lib/team";

/** Founder cards. On the About page the link back to About is hidden. */
export function Founders({ showAboutLink = true }: { showAboutLink?: boolean }) {
  return (
    <section aria-labelledby="founders-title" className="py-20 lg:py-28">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>Who you&rsquo;ll work with</Eyebrow>
            <h2 id="founders-title" className="display mt-5 text-[clamp(2.2rem,4.6vw,4rem)]">
              The people you&rsquo;ll actually talk to.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-lg text-ink-soft">
              {site.name} was founded in 2026 by three friends in Chennai. Today we&rsquo;re a team of {teamSize}{" "}
              engineers and designers.
            </p>
            {showAboutLink ? (
              <Button href="/about" variant="text" className="mt-5">
                About {site.name}
              </Button>
            ) : null}
          </div>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {founders.map((person, index) => (
            <Reveal as="li" key={person.name} delay={index * 80} className="group">
              <ImageSlot
                file={person.file}
                alt={`Portrait of ${person.name}, ${person.role} at ${site.name}`}
                mark={person.name.charAt(0)}
                aspect="portrait"
                cut="corner"
              />
              <div className="mt-5 border-b-2 border-ink pb-4">
                <h3 className="heading text-2xl">{person.name}</h3>
                <p className="mt-1 font-mono text-[0.8125rem] text-ink-soft">{person.role}</p>
              </div>
              {person.bio ? <p className="mt-3 text-ink-soft">{person.bio}</p> : null}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
