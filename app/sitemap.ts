import {solutions} from "../lib/solutions";
import {sectors,sectorPath} from "../lib/industrial-sectors";
import {studies} from "../lib/editions";
import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/seo";
import { blogLastModified, blogPaths } from "../lib/blog";

export const dynamic = "force-static";

// Dates describe substantive page edits, not each deployment or build.
// Unknown dates are omitted rather than assigning every URL the same date.
const lastModified: Record<string, string> = {
  "/": "2026-10-22",
  "/herramientas/": "2026-12-17",
  "/casos-de-exito/": "2026-12-17",
  "/diseno-web-autoadministrable/": "2026-12-17",
  "/diseno-web-industrial/": "2026-12-17",
  "/precios/": "2026-12-18",
  "/rediseno-web/": "2026-12-17",
  "/tiendas-online/": "2026-12-17",
  "/marketing-digital/": "2026-10-22",
  "/posicionamiento-web/": "2026-12-20",
};
const pages: Array<{ path: string; priority: number; changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]> }> = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/diseno-web-autoadministrable/", priority: 0.95, changeFrequency: "monthly" },
  { path: "/diseno-web-industrial/", priority: 0.9, changeFrequency: "monthly" },
  { path: "/precios/", priority: 0.85, changeFrequency: "monthly" },
  { path: "/rediseno-web/", priority: 0.9, changeFrequency: "monthly" },
  { path: "/tiendas-online/", priority: 0.9, changeFrequency: "monthly" },
  { path: "/marketing-digital/", priority: 0.9, changeFrequency: "monthly" },
  { path: "/posicionamiento-web/", priority: 0.9, changeFrequency: "monthly" },
  { path: "/herramientas/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/portfolio/", priority: 0.9, changeFrequency: "weekly" },
  { path: "/casos-de-exito/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/testimonios/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contacto/", priority: 0.6, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    ...(lastModified[path] ? { lastModified: lastModified[path] } : {}),
    changeFrequency,
    priority,
  })), ...solutions.map(s=>({url:SITE_URL+"/"+s.slug+"/",lastModified:"2026-12-17",priority:0.85})), ...sectors.map(s=>({url:SITE_URL+sectorPath(s.slug),lastModified:"2026-12-17",priority:0.8})), ...studies.map(p=>({url:SITE_URL+"/casos-de-exito/"+p.slug+"/",lastModified:"2026-12-17",priority:0.7})), ...blogPaths.map(path => ({ url: `${SITE_URL}${path}`, lastModified: blogLastModified(path), priority: 0.5, changeFrequency: "monthly" as const }))];
}
