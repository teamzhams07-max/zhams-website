import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { facets } from "@/components/brand/FacetMark";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

// The social preview (WhatsApp, LinkedIn, Google…), drawn from code at build time so it
// always matches the site. Fonts are static instances in /assets/fonts.

// Static export: render once at build time
export const dynamic = "force-static";
export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Hex values for the theme tokens the mark uses (CSS variables don't exist inside the image renderer)
const tokens: Record<string, string> = {
  "var(--color-crimson)": "#c12c42",
  "var(--color-coral)": "#f1374f",
  "var(--color-magenta)": "#b0217a",
  "var(--color-aubergine)": "#391143",
  "var(--color-gold)": "#dfa102",
  "var(--color-gold-deep)": "#a87806",
  "url(#zh-panel)": "url(#og-panel)",
};

const INK = "#16101a";
const PAPER = "#fbfaf8";

export default async function OpengraphImage() {
  const [display, mono] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Archivo-Expanded-ExtraBold.woff")),
    readFile(join(process.cwd(), "assets/fonts/IBMPlexMono-Medium.woff")),
  ]);

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: PAPER, color: INK }}>
        {/* Left: wordmark, headline, the three registered activities */}
        <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "64px 0 0 72px" }}>
          <div style={{ display: "flex", alignItems: "center", fontFamily: "Plex", fontSize: 22 }}>
            <svg width="16" height="16" viewBox="0 0 12 12" style={{ marginRight: 14 }}>
              <polygon points="0,12 12,0 12,12" fill="#dfa102" />
            </svg>
            Software studio · Chennai, India
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 36,
              fontFamily: "Archivo",
              fontSize: 66,
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
              maxWidth: 720,
            }}
          >
            We build the software your business runs on.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "auto",
              borderTop: `3px solid ${INK}`,
              fontFamily: "Plex",
              fontSize: 19,
            }}
          >
            {services.map((service, index) => (
              <div
                key={service.code}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  padding: "18px 22px 30px",
                  paddingLeft: index === 0 ? 0 : 22,
                  borderLeft: index === 0 ? "none" : `3px solid ${INK}`,
                }}
              >
                <span style={{ color: "#564c5b" }}>{service.code}</span>
                <span style={{ marginTop: 4 }}>{service.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: the faceted mark on a hatched plane cut on the logo's angle */}
        <div style={{ display: "flex", position: "relative", width: 380, alignItems: "center", justifyContent: "center" }}>
          <svg width="300" height="560" viewBox="0 0 300 560" style={{ position: "absolute", top: 35, left: 60 }}>
            <defs>
              <pattern id="og-hatch" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-56)">
                <rect width="2.5" height="16" fill="#a87806" fillOpacity="0.35" />
              </pattern>
            </defs>
            <polygon points="66,0 300,0 234,560 0,560" fill="#efebe7" />
            <polygon points="66,0 300,0 234,560 0,560" fill="url(#og-hatch)" />
          </svg>
          <svg width="268" height="437" viewBox="-4 -4 451 735" style={{ position: "relative", marginRight: 40 }}>
            <defs>
              <linearGradient id="og-panel" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#e2306a" />
                <stop offset="0.55" stopColor="#a52a9a" />
                <stop offset="1" stopColor="#5f2fc4" />
              </linearGradient>
            </defs>
            {facets.map((facet) => (
              <polygon
                key={facet.id}
                points={facet.points}
                fill={tokens[facet.fill]}
                stroke={INK}
                strokeWidth={5}
                strokeLinejoin="round"
              />
            ))}
          </svg>
        </div>

        {/* Gold rule along the bottom edge */}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 10, background: "#dfa102" }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: display, weight: 800, style: "normal" },
        { name: "Plex", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
