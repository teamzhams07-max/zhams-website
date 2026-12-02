import type { MetadataRoute } from "next";
import { assistantsPage } from "@/lib/assistants";
import { interiorPage } from "@/lib/interior";
import { productsPage, zSlotDesk } from "@/lib/products";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { projects } from "@/lib/work";

// Static export: generate once at build time
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services/",
    ...services.map((service) => `${service.href}/`),
    `${assistantsPage.href}/`,
    `${interiorPage.href}/`,
    `${productsPage.href}/`,
    `${zSlotDesk.href}/`,
    "/work/",
    ...projects.map((project) => `${project.href}/`),
    "/about/",
    "/careers/",
    "/contact/",
    "/privacy/",
    "/terms/",
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
