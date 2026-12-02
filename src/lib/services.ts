// The three services, one per registered business activity (NIC 2008 codes).
// Shared by the home page tiles, the nav mega-menu and the service pages.

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  href: string;
  code: string;
  name: string;
  /** One line for the menu */
  short: string;
  /** Two or three sentences for the home tile */
  summary: string;
  /** What a client typically gets (home tile bullets) */
  includes: string[];
  scene: "build" | "web" | "support";
  /** Service page content */
  headline: string;
  intro: string;
  offerTitle: string;
  offer: { title: string; text: string }[];
  deliverables: string[];
  /** Typical phases; durations depend on scope */
  timeline: { phase: string; duration: string }[];
  tools: string[];
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "custom-software",
    href: "/services/custom-software",
    code: "62011",
    name: "Custom software",
    short: "Mobile apps, web apps, billing software and CRMs, built for how you work.",
    summary:
      "We design and build software around your business: customer apps for iOS and Android, web platforms, billing software, CRMs and the internal tools your team uses every day. You own every line of it.",
    includes: ["iOS and Android apps", "Web applications", "Billing software", "CRM systems", "Admin panels and dashboards", "APIs and integrations"],
    scene: "build",
    headline: "Software that fits the way your business already works.",
    intro:
      "From a customer app on the Play Store to the admin panel your staff use all day, we build software around your process, so your team doesn't have to work around the software.",
    offerTitle: "What we build",
    offer: [
      { title: "Mobile apps", text: "iOS and Android apps from one shared codebase, or fully native when the product needs it." },
      { title: "Web applications", text: "Customer portals, booking systems, marketplaces and software-as-a-service products." },
      {
        title: "Billing software",
        text: "Invoices, GST bills, receipts, stock and daily sales reports, built around how your counter or office actually bills.",
      },
      {
        title: "CRM systems",
        text: "One place for every lead and customer: follow-ups, call notes, pipelines and reminders, so nothing slips.",
      },
      { title: "Admin panels & dashboards", text: "The tools your team uses to run the product: users, content, orders and reports." },
      { title: "APIs & integrations", text: "Payments, SMS, WhatsApp, maps, accounting software and the systems you already use." },
    ],
    deliverables: [
      "A clickable prototype before development starts",
      "Source code in a repository you own",
      "Apps published to the App Store and Play Store",
      "Admin access, credentials and documentation",
      "A handover session with your team",
    ],
    timeline: [
      { phase: "Discovery", duration: "1–2 weeks" },
      { phase: "Design", duration: "2–4 weeks" },
      { phase: "Build", duration: "6–16 weeks" },
      { phase: "Launch", duration: "1 week" },
    ],
    tools: ["React Native", "Flutter", "React", "Next.js", "Node.js", "PostgreSQL", "Firebase", "AWS"],
    faqs: [
      {
        q: "How much does a custom app cost?",
        a: "It depends on what the app needs to do. After the intro call we send a fixed, written quote, so you know the full price before any work starts.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The code lives in your own repository from the first day, and every account (app stores, servers, domains) is registered in your name.",
      },
      {
        q: "Can you take over an app someone else built?",
        a: "Yes. We start with a short code review, tell you honestly what state it's in, and then suggest whether to improve it or rebuild parts of it.",
      },
      {
        q: "Will you sign an NDA?",
        a: "Yes. We're happy to sign one before you share the details of your idea.",
      },
    ],
  },
  {
    slug: "web-design",
    href: "/services/web-design",
    code: "62012",
    name: "Web design",
    short: "Company websites that load fast and explain you clearly.",
    summary:
      "A website is often the first conversation a customer has with you. We plan the content, design every page and build it to load fast on any phone, so that conversation goes well.",
    includes: ["Company and product websites", "Landing pages", "Content and structure", "SEO groundwork"],
    scene: "web",
    headline: "A website that explains your business in the first ten seconds.",
    intro:
      "Most visitors decide within seconds whether to stay. We work out what your website needs to say, design every page around it, and build it to load fast on the phones your customers actually use.",
    offerTitle: "What we design",
    offer: [
      { title: "Company websites", text: "Clear, credible sites that explain who you are, what you do and how to reach you." },
      { title: "Product & landing pages", text: "Focused pages for a launch, a campaign or a single product, built to convert." },
      { title: "Website redesigns", text: "A fresh structure and design for a site that no longer reflects your business." },
      { title: "Content & SEO groundwork", text: "Page structure, headings, metadata and copy that search engines and people both understand." },
    ],
    deliverables: [
      "A sitemap and content plan",
      "Designs for desktop and mobile",
      "The finished site, built and launched",
      "An editor so your team can update content",
      "Basic SEO and analytics setup",
    ],
    timeline: [
      { phase: "Plan", duration: "1 week" },
      { phase: "Design", duration: "1–2 weeks" },
      { phase: "Build", duration: "2–3 weeks" },
      { phase: "Launch", duration: "2–3 days" },
    ],
    tools: ["Figma", "Next.js", "WordPress", "Tailwind CSS", "Vercel", "Google Analytics", "Search Console"],
    faqs: [
      {
        q: "Can we update the website ourselves?",
        a: "Yes. Unless you'd rather we handle it, we set up an editor so your team can change text, images and pages without touching code.",
      },
      {
        q: "Do you write the content?",
        a: "We plan the structure and help you write it. You know your business best, so we work from your input and shape it into clear copy.",
      },
      {
        q: "Will it work well on phones?",
        a: "Every page is designed for mobile first, then scaled up to tablets and desktops. Most of your visitors will be on a phone.",
      },
      {
        q: "Do you handle the domain and hosting?",
        a: "We can set both up for you, in your name, or work with the provider you already use.",
      },
    ],
  },
  {
    slug: "support-maintenance",
    href: "/services/support-maintenance",
    code: "62013",
    name: "Support & maintenance",
    short: "Updates, fixes and monitoring after launch, on a monthly plan.",
    summary:
      "Software needs looking after. We keep your app or site updated, secure and running, fix what breaks, and keep improving it, whether we built it or someone else did.",
    includes: ["Bug fixes and updates", "Security patches", "Uptime monitoring", "Small improvements each month"],
    scene: "support",
    headline: "Launch is the start. We keep it running after that.",
    intro:
      "Phones update, libraries age and users find new edge cases. A monthly support plan keeps your app or website healthy, so you can focus on your business instead of your software.",
    offerTitle: "What a plan covers",
    offer: [
      { title: "Bug fixes", text: "Something broken? Report it and we fix it, test it and release the fix." },
      { title: "Updates & security", text: "Operating system updates, library upgrades and security patches, before they become problems." },
      { title: "Monitoring & backups", text: "We watch uptime and errors, keep backups, and often spot issues before your users do." },
      { title: "Small improvements", text: "Hours each month for the changes your users ask for: a new field, a new report, a better screen." },
    ],
    deliverables: [
      "A named contact for every request",
      "A shared board to report and track issues",
      "A monthly report of what we fixed and changed",
      "Agreed response times for urgent issues",
      "Unused improvement hours explained, never hidden",
    ],
    timeline: [
      { phase: "Code review", duration: "1 week" },
      { phase: "Setup", duration: "2–3 days" },
      { phase: "Monthly support", duration: "ongoing" },
    ],
    tools: ["GitHub", "Sentry", "UptimeRobot", "Firebase Crashlytics", "Google Play Console", "App Store Connect"],
    faqs: [
      {
        q: "Can you support software someone else built?",
        a: "Yes. We begin with a one-week code review so we understand how it works, then take it over from there.",
      },
      {
        q: "What happens when something breaks urgently?",
        a: "Urgent issues jump the queue. Your plan sets out exactly how quickly we respond to each kind of problem.",
      },
      {
        q: "Is there a long contract?",
        a: "Plans run month to month. If it isn't working for you, you can stop, and we'll hand everything over cleanly.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
