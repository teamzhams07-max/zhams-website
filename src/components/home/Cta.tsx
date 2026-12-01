import { Button } from "@/components/ui/Button";
import { phoneHref, site } from "@/lib/site";

type CtaProps = {
  title?: string;
  text?: string;
};

/** Closing call to action: a coral plane cut on the logo's angle, sitting on the footer */
export function Cta({
  title = "Tell us what you’re building.",
  text = "We reply within two working days, with a real person and a straight answer.",
}: CtaProps) {
  return (
    <section aria-labelledby="cta-title" className="cut-top bg-coral pb-16 pt-[calc(3.5vw+4rem)] lg:pb-24">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end">
        <h2 id="cta-title" className="display text-[clamp(2.6rem,6vw,5.5rem)] lg:col-span-8">
          {title}
        </h2>
        <div className="lg:col-span-4">
          <p className="text-lg font-medium">{text}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href="/contact" variant="outline" size="lg" className="bg-paper hover:bg-ink">
              Start a project
            </Button>
            <a href={`mailto:${site.contact.email}`} className="font-semibold underline decoration-2 underline-offset-[6px]">
              {site.contact.email}
            </a>
            {site.contact.phone ? (
              <a href={phoneHref} className="font-semibold underline decoration-2 underline-offset-[6px]">
                {site.contact.phone}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
