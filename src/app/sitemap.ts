import type { MetadataRoute } from "next";
import { nav, policyLinks, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...nav.map((n) => n.href), "/programmes", "/donate", "/get-help", ...policyLinks.map((p) => p.href)];
  return [...new Set(paths)].map((path) => ({ url: new URL(path, site.url).toString() }));
}
