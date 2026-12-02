import { teamSize } from "./team";

// Site-wide content that is reused in several places.
// Leave a value as "" to hide it — empty contact rows and social icons are not rendered.

export const site = {
  name: "Z-Hams",
  // Domain not decided yet — set NEXT_PUBLIC_SITE_URL once it is (used for canonical + Open Graph URLs)
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://zhams.com",
  description:
    `Z-Hams builds custom software, websites and long-term support for businesses, from a ${teamSize}-person team in Chennai.`,
  tagline: "We build the software your business runs on.",
  contact: {
    email: "teamzhams07@gmail.com",
    phone: "+91 74489 03035",
    whatsapp: true, // the phone number above is on WhatsApp; set false to hide the WhatsApp links
    location: "Chennai, India",
  },
  social: {
    linkedin: "" as string, // company page URL
    instagram: "" as string, // profile URL
  },
} as const;

/** The phone number as a tel: link (spaces removed) */
export const phoneHref = `tel:${site.contact.phone.replace(/\s/g, "")}`;

/** WhatsApp chat link for the same number, with a greeting typed in for the visitor. "" when hidden. */
export const whatsappHref =
  site.contact.whatsapp && site.contact.phone
    ? `https://wa.me/${site.contact.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
        "Hi Z-Hams, I'd like to talk about a project.",
      )}`
    : "";

// "Services" opens the mega-menu (see Navbar); these sit beside it
export const navLinks = [
  { label: "Work", href: "/work" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
] as const;
