import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${site.name} collects and uses personal information on this website.`,
  alternates: { canonical: "/privacy/" },
};

// Plain-language starting point. Have it reviewed by a lawyer before launch,
// and update the company name once registration is complete.
export default function PrivacyPage() {
  const email = site.contact.email;
  return (
    <LegalPage
      title="Privacy policy"
      updated="1 November 2026"
      sections={[
        {
          heading: "Who we are",
          body: (
            <p>
              This website is run by {site.name}, a software company based in {site.contact.location}. If you have any
              question about your personal information, email <a href={`mailto:${email}`}>{email}</a>.
            </p>
          ),
        },
        {
          heading: "What we collect",
          body: (
            <>
              <p>
                We only collect what you choose to send us. When you use the contact form, we receive your name, email
                address, company (if you add it), the service you&rsquo;re interested in and your message.
              </p>
              <p>If you email us directly, we receive your email address and whatever you write.</p>
            </>
          ),
        },
        {
          heading: "How we use it",
          body: (
            <p>
              We use your details only to reply to you and to discuss your project. We don&rsquo;t sell your
              information, add you to mailing lists, or share it with anyone for marketing.
            </p>
          ),
        },
        {
          heading: "Services we rely on",
          body: (
            <p>
              Contact form messages are delivered to our inbox by Web3Forms, and our email is hosted by Google. These
              providers process your message only to deliver and store it for us.
            </p>
          ),
        },
        {
          heading: "How long we keep it",
          body: (
            <p>
              We keep enquiries for as long as we need them to discuss or deliver your project, and for any period
              required by law. Ask us at any time and we&rsquo;ll delete them.
            </p>
          ),
        },
        {
          heading: "Your rights",
          body: (
            <p>
              Under India&rsquo;s Digital Personal Data Protection Act, 2023, you can ask to see, correct or delete the
              personal information we hold about you. Email <a href={`mailto:${email}`}>{email}</a> and we&rsquo;ll
              respond promptly.
            </p>
          ),
        },
        {
          heading: "Cookies",
          body: <p>This website doesn&rsquo;t use advertising or tracking cookies.</p>,
        },
        {
          heading: "Changes",
          body: <p>If we change this policy, we&rsquo;ll update this page and the date at the top.</p>,
        },
      ]}
    />
  );
}
