import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/**
 * The Z-Hams logo rebuilt as individual facets (traced from public/logo.png, 443 × 727),
 * so it can assemble on load and shift with the pointer.
 * dx/dy/rot: where each facet flies in from. depth: how far it moves with the pointer.
 */
export const facets = [
  { id: "top-left", points: "22,4 348,128 22,128", fill: "var(--color-crimson)", dx: "-60%", dy: "-80%", rot: "-14deg", depth: 10 },
  { id: "top-right", points: "22,4 440,4 348,128", fill: "var(--color-coral)", dx: "40%", dy: "-120%", rot: "8deg", depth: 14 },
  { id: "right", points: "348,128 440,4 440,212 243,443", fill: "var(--color-magenta)", dx: "90%", dy: "-30%", rot: "12deg", depth: 18 },
  { id: "panel", points: "22,128 348,128 243,443 80,592 4,598", fill: "url(#zh-panel)", dx: "-70%", dy: "10%", rot: "-6deg", depth: 6, hatch: true },
  { id: "band", points: "243,443 440,212 440,400 272,592 80,592", fill: "var(--color-aubergine)", dx: "80%", dy: "50%", rot: "-10deg", depth: 22 },
  { id: "gold-1", points: "4,598 80,592 4,722", fill: "var(--color-gold-deep)", dx: "-90%", dy: "90%", rot: "20deg", depth: 12 },
  { id: "gold-2", points: "80,592 152,722 4,722", fill: "var(--color-gold)", dx: "-40%", dy: "140%", rot: "-18deg", depth: 16 },
  { id: "gold-3", points: "80,592 192,592 152,722", fill: "var(--color-gold)", dx: "10%", dy: "160%", rot: "24deg", depth: 20 },
  { id: "gold-4", points: "192,592 272,592 152,722", fill: "var(--color-gold)", dx: "50%", dy: "150%", rot: "-22deg", depth: 24 },
  { id: "gold-5", points: "272,592 440,590 440,722 152,722", fill: "var(--color-gold)", dx: "70%", dy: "110%", rot: "10deg", depth: 26 },
];

type FacetMarkProps = {
  /** Play the one-time assembly animation */
  animate?: boolean;
  /** Outline colour; ink on light grounds, paper on dark */
  stroke?: string;
  /** Knock one facet out of place (used on the 404 page) */
  loose?: string;
  className?: string;
  title?: string;
};

export function FacetMark({ animate = false, stroke = "var(--color-ink)", loose, className, title }: FacetMarkProps) {
  return (
    <svg
      viewBox="-4 -4 451 735"
      className={cn(animate && "facet-animate", "overflow-visible", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id="zh-panel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e2306a" />
          <stop offset="0.55" stopColor="#a52a9a" />
          <stop offset="1" stopColor="#5f2fc4" />
        </linearGradient>
        <pattern id="zh-hatch" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <rect width="7" height="26" fill="#fff" fillOpacity="0.13" />
        </pattern>
      </defs>
      {facets.map((facet, index) => (
        <g
          key={facet.id}
          className="facet"
          transform={facet.id === loose ? "translate(60 -70) rotate(9)" : undefined}
          style={
            {
              "--dx": facet.dx,
              "--dy": facet.dy,
              "--rot": facet.rot,
              "--depth": facet.depth,
              "--delay": `${index * 70}ms`,
            } as CSSProperties
          }
        >
          <polygon points={facet.points} fill={facet.fill} />
          {facet.hatch ? <polygon points={facet.points} fill="url(#zh-hatch)" /> : null}
          <polygon points={facet.points} fill="none" stroke={stroke} strokeWidth={5} strokeLinejoin="round" />
        </g>
      ))}
    </svg>
  );
}
