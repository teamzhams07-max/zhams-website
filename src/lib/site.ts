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
    phone: "" as string, // e.g. "+91 98765 43210"
    location: "Chennai, India",
  },
  social: {
    linkedin: "" as string, // company page URL
    instagram: "" as string, // profile URL
  },
} as const;

// "Services" opens the mega-menu (see Navbar); these sit beside it
export const navLinks = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
] as const;
