// Case studies, newest first. Screenshots live in /public/images/work.
//
// The healthcare app is under NDA: never show its product name, logo, the client's name or the
// product's core idea. Describe only what we built and how. Pick screenshots with that in mind.

export type Project = {
  slug: string;
  href: string;
  name: string;
  /** Who it was for, as it may be shown publicly */
  client: string;
  summary: string;
  facts: { term: string; value: string }[];
  /** Live URL, when the client is happy for us to link it */
  url?: string;
};

export const hospitalSite: Project = {
  slug: "jass-hospital",
  href: "/work/jass-hospital",
  name: "JASS Hospital",
  client: "JASS Hospital, Kolathur, Chennai",
  summary:
    "The website for a 24-hour multi-speciality hospital in Chennai: booking in a few taps, four languages, and a specialities showcase people actually scroll through.",
  facts: [
    { term: "Client", value: "JASS Hospital, Chennai" },
    { term: "Scope", value: "Website · Booking · Assistant" },
    { term: "Services", value: "62012 · 62011" },
    { term: "Status", value: "Live" },
  ],
  url: "https://jasshospital.in",
};

export const healthApp: Project = {
  slug: "healthcare-app",
  href: "/work/healthcare-app",
  name: "Healthcare app",
  client: "A healthcare provider (confidential)",
  summary:
    "A patient app and the admin panel behind it, for a healthcare provider in India. We designed and built both, end to end. The client and product stay confidential.",
  facts: [
    { term: "Client", value: "Confidential" },
    { term: "Scope", value: "Patient app · Admin panel" },
    { term: "Services", value: "62011 · 62012" },
    { term: "Status", value: "In development" },
  ],
};

export const projects: Project[] = [hospitalSite, healthApp];
