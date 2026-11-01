// X/Twitter uses the same preview as Open Graph
import OpengraphImage from "./opengraph-image";
import { site } from "@/lib/site";

// Static export: render once at build time
export const dynamic = "force-static";
export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default OpengraphImage;
