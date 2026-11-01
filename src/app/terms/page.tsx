import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: `Terms for using the ${site.name} website.`,
  alternates: { canonical: "/terms/" },
};

// Website terms only; client work is governed by each project's own agreement.
// Have this reviewed by a lawyer before launch.
export default function TermsPage() {
  const email = site.contact.email;
  return (
    <LegalPage
      title="Terms of use"
      updated="1 November 2026"
      sections={[
        {
          heading: "About these terms",
          body: (
            <p>
              These terms cover your use of this website. Any work we do for you is covered by a separate written
              agreement, which takes priority over anything on this site.
            </p>
          ),
        },
        {
          heading: "Information on this site",
          body: (
            <p>
              We describe our services as accurately as we can, but nothing here is an offer or a quote. Prices,
              timelines and scope are confirmed only in a written proposal.
            </p>
          ),
        },
        {
          heading: "Our content",
          body: (
            <p>
              The text, design, logo and images on this site belong to {site.name} or to the clients who gave us
              permission to show their work. Please don&rsquo;t copy them without asking.
            </p>
          ),
        },
        {
          heading: "Links to other sites",
          body: <p>Where we link to other websites, we aren&rsquo;t responsible for their content or policies.</p>,
        },
        {
          heading: "Liability",
          body: (
            <p>
              We work to keep this site accurate and available, but we can&rsquo;t guarantee it will always be either.
              We aren&rsquo;t liable for losses that come from relying on the site alone.
            </p>
          ),
        },
        {
          heading: "Governing law",
          body: <p>These terms are governed by the laws of India, and the courts of Chennai have jurisdiction.</p>,
        },
        {
          heading: "Contact",
          body: (
            <p>
              Questions about these terms? Email <a href={`mailto:${email}`}>{email}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
