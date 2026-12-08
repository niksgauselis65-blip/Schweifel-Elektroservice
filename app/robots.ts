import type { MetadataRoute } from "next";
import { isDemo, site } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Im Demo-Modus Crawling erlauben, damit Suchmaschinen das noindex-Tag sehen, aber keine Sitemap anbieten.
  if (isDemo) return { rules: { userAgent: "*", allow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
