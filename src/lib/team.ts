// Founder names and photos (home + About) and the About team photo stay hidden until this is true
export const showPeople = false;

export type Founder = {
  name: string;
  role: string;
  /** Photo in /public/images; a facet placeholder shows until it exists */
  file: string;
  bio: string; // optional one-line bio
};

export const founders: Founder[] = [
  { name: "Lokesh", role: "Co-Founder & CEO", file: "lokesh.jpg", bio: "" },
  { name: "Aravindh", role: "Co-Founder & CFO", file: "aravindh.jpg", bio: "" },
  { name: "Vettri Selvam", role: "Co-Founder & COO", file: "vettri-selvam.jpg", bio: "" },
];

export const teamSize = 10;
