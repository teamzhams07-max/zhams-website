import type { SVGProps } from "react";

// Thin-stroke brand marks drawn in the same style as lucide (lucide no longer ships brand icons).
const base = (props: SVGProps<SVGSVGElement>) => ({
  xmlns: "http://www.w3.org/2000/svg",
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...props,
});

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <path d="M2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

/** A round speech bubble with a handset inside, the shape people recognise as WhatsApp */
export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="M3.5 20.5l1.3-4.3A8.6 8.6 0 1 1 8 19.4z" />
      <path d="M9 8.2c.2-.4.5-.5.8-.5h.5l.9 2.1-.7.9c.5 1 1.3 1.8 2.3 2.3l.9-.7 2.1.9v.5c0 .3-.1.6-.5.8-.7.4-1.6.5-2.4.1a8 8 0 0 1-3.9-3.9c-.4-.8-.3-1.7 0-2.5z" />
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

