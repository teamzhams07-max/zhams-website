import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { phoneHref, site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a project with ${site.name}. Email ${site.contact.email} or send us a message; we reply within two working days.`,
  alternates: { canonical: "/contact/" },
};

const nextSteps = [
  { title: "We read it", text: "A founder reads every enquiry, not a sales team." },
  { title: "We reply", text: "Within two working days, with questions or a time for a call." },
  { title: "We talk", text: "A free 30-minute call. You get a straight answer on fit, cost and timing." },
];

export default function ContactPage() {
  const details = [
    { term: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
    { term: "Phone", value: site.contact.phone, href: phoneHref },
    { term: "WhatsApp", value: whatsappHref ? "Chat with us on WhatsApp" : "", href: whatsappHref },
    { term: "Location", value: site.contact.location, href: undefined },
  ].filter((item) => item.value); // empty values in site.ts are hidden

  return (
    <section className="py-14 md:py-20">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="display mt-6 text-[clamp(2.4rem,5vw,4.5rem)]">Tell us what you&rsquo;re building.</h1>
          <p className="mt-6 max-w-md text-lg text-ink-soft md:text-xl">
            A few lines is enough to start. If it&rsquo;s easier, just email us.
          </p>

          <dl className="mt-10 border-t-2 border-ink">
            {details.map((item) => (
              <div key={item.term} className="border-b-2 border-ink py-4">
                <dt className="font-mono text-[0.8125rem] text-ink-soft">{item.term}</dt>
                <dd className="heading mt-1 text-xl">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="hover:text-coral"
                      {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                    >
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-12 font-mono text-[0.8125rem] text-ink-soft">What happens next</h2>
          <ol className="mt-4 space-y-4">
            {nextSteps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="display text-2xl text-coral" aria-hidden="true">
                  {index + 1}
                </span>
                <span>
                  <span className="heading block text-lg">{step.title}</span>
                  <span className="text-ink-soft">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
