// Z-Hams' own products: things we build for ourselves, not for one client.
// Status lines must stay honest — update them as each product moves along.

export type ProductStatus = "In development" | "Planning & design" | "In use";

export type Product = {
  id: string;
  name: string;
  href: string;
  kind: string;
  status: ProductStatus;
  summary: string;
};

export const zSlotDesk = {
  id: "z-slotdesk",
  name: "Z-SlotDesk",
  href: "/products/z-slotdesk",
  kind: "Booking platform · multi-business",
  status: "In development" as ProductStatus,
  tagline: "Online slot booking with advance payment and WhatsApp, for any business that runs on time slots.",
  summary:
    "A white-label booking platform for turfs, gaming cafes, gyms, clinics and salons: a branded website, slot booking with mandatory advance payment, QR tickets, WhatsApp confirmations and reminders, and an admin panel. One product, set up for each business without writing new code.",
  /** What “the resource” and “the service” mean for each business type */
  presets: [
    { business: "Turf & sports courts", resource: "Court or turf", services: "Football 5s, cricket nets, badminton", slot: "60 min" },
    { business: "Gaming cafes", resource: "PC, PS5 or VR station", services: "PC gaming, console, VR", slot: "30–60 min" },
    { business: "Gyms & studios", resource: "Trainer or class room", services: "Personal training, yoga, Zumba", slot: "45–60 min" },
    { business: "Clinics", resource: "Doctor", services: "Consultation, follow-up, procedure", slot: "10–30 min" },
    { business: "Salons & spas", resource: "Stylist or chair", services: "Haircut, facial", slot: "30–90 min" },
  ],
  features: [
    {
      title: "No free slots",
      text: "Customers pay an advance (25% by default, set by the business) or the full amount to book. No more empty slots from people who never turn up.",
    },
    {
      title: "Booking in four steps",
      text: "Pick a service, pick a time from the slots that are really free, enter your details, pay. Built for phones first.",
    },
    {
      title: "Never double-booked",
      text: "A slot is held for ten minutes while the customer pays, and the database itself refuses two bookings for the same court, doctor or station.",
    },
    {
      title: "Payments with Razorpay",
      text: "Advance or full payment online, a payment link for the balance, cash and UPI recorded at the counter, refunds from the admin panel.",
    },
    {
      title: "Tickets with a QR code",
      text: "Every booking gets a short code like TRF-7K3P9Q and a signed QR. Staff scan it, collect any balance and check the customer in.",
    },
    {
      title: "WhatsApp that runs itself",
      text: "Confirmation with the ticket, reminders before the slot, balance-due links, cancellations and follow-ups, sent from the business's own WhatsApp number.",
    },
    {
      title: "Peak and off-peak pricing",
      text: "Different prices by day, time, weekend or festival date, worked out automatically for every slot.",
    },
    {
      title: "An admin panel for the whole day",
      text: "Calendar by court or doctor, bookings, walk-ins, check-in, customers, payments and reports, with owner, manager and staff roles.",
    },
  ],
  ownership:
    "Each business gets its own copy, running in its own hosting, database, Razorpay and WhatsApp accounts. Payments go straight to the business, and the data stays theirs.",
  /** Build progress, phase by phase. Keep in step with the Z-SlotDesk repository. */
  progress: [
    { phase: "Foundation: database, security, presets, settings", done: true },
    { phase: "Slot engine and pricing engine", done: true },
    { phase: "Public website, booking flow and slot holds", done: true },
    { phase: "Razorpay payments, balance links and refunds", done: false },
    { phase: "Tickets, QR codes and check-in", done: false },
    { phase: "Admin panel", done: false },
    { phase: "WhatsApp automation", done: false },
    { phase: "Setup wizard and demo businesses", done: false },
  ],
};

/** Games we're designing. Add genre, platforms and art here once they're announced. */
export const games: Product[] = [
  {
    id: "alvix",
    name: "Alvix",
    href: "/products#alvix",
    kind: "Original game",
    status: "Planning & design",
    summary: "An original game being planned and designed in-house at Z-Hams. More to share as it takes shape.",
  },
  {
    id: "biome-fighter",
    name: "Biome Fighter",
    href: "/products#biome-fighter",
    kind: "Original game",
    status: "Planning & design",
    summary: "An original game in planning and design at Z-Hams. Details to follow.",
  },
];

export const productsPage = {
  href: "/products",
  name: "Products",
};
