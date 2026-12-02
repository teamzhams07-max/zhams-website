import Link from "next/link";
import { navLinks, phoneHref, site, whatsappHref } from "@/lib/site";
import { assistantsPage } from "@/lib/assistants";
import { interiorPage } from "@/lib/interior";
import { services } from "@/lib/services";
import { FacetMark } from "@/components/brand/FacetMark";
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/icons/Social";

// Profiles without a URL in site.ts are left out
const socials = [
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedInIcon },
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
].filter((social) => social.href);

const columns = [
  {
    title: "Services",
    links: [
      ...services.map((service) => ({ label: service.name, href: service.href })),
      { label: assistantsPage.name, href: assistantsPage.href },
      { label: interiorPage.name, href: interiorPage.href },
    ],
  },
  { title: "Company", links: [...navLinks, { label: "Contact", href: "/contact" }] },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-aubergine text-paper">
      {/* The mark, oversized and cropped by the page edge */}
      <FacetMark
        stroke="var(--color-aubergine-deep)"
        className="pointer-events-none absolute -bottom-48 -right-32 h-[34rem] w-auto opacity-35 md:-right-20 md:h-[42rem]"
      />

      <div className="container-site relative py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="heading text-3xl">{site.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-lg text-paper/80">{site.tagline}</p>
            <a
              href={`mailto:${site.contact.email}`}
              className="mt-8 inline-block text-lg font-semibold underline decoration-coral decoration-2 underline-offset-[6px] hover:text-coral"
            >
              {site.contact.email}
            </a>
            {site.contact.phone ? (
              <a href={phoneHref} className="mt-2 block text-lg hover:text-coral">
                {site.contact.phone}
              </a>
            ) : null}
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener"
                className="mt-2 inline-flex items-center gap-2 text-lg hover:text-coral"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Chat on WhatsApp
              </a>
            ) : null}
            <p className="mt-2 text-paper/75">{site.contact.location}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="font-mono text-[0.8125rem] text-paper/60">{column.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="font-semibold hover:text-coral">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t-2 border-paper/20 pt-6 md:flex-row md:items-center md:justify-between">
          {/* Add "Pvt Ltd" and CIN after registration */}
          <p className="font-mono text-[0.8125rem] text-paper/70">
            © 2026 {site.name} · Chennai, India
          </p>
          <p className="font-mono text-[0.8125rem] text-paper/70">
            {services.map((service) => service.code).join(" · ")}
          </p>
          {socials.length > 0 && (
            <ul className="flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={`${site.name} on ${label}`}
                    className="inline-flex h-10 w-10 items-center justify-center border-2 border-paper/40 hover:border-coral hover:text-coral"
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
