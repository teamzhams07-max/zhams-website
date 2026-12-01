// Client reviews, shown word for word as the client wrote them. Newest first.
// Only add a review the client sent us and is happy to see published.

export type Review = {
  /** Who wrote it, as it may be shown publicly */
  author: string;
  /** The project it is about (a slug from work.ts), so a case study can show its own review */
  project?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** One paragraph per entry */
  text: string[];
};

export const reviews: Review[] = [
  {
    author: "Blackline Detailing Studio",
    project: "blackline-detailing",
    rating: 5,
    text: [
      "Had a great experience working with Z-Hams for creating our shop website. The team was professional, creative, and understood exactly what we wanted. They delivered a clean, attractive, and user-friendly website that perfectly represents our business.",
      "Really appreciate their dedication, communication, and quality of work. Highly recommended to anyone looking for professional website development. Keep up the great work, Z-Hams! 👏",
    ],
  },
];
