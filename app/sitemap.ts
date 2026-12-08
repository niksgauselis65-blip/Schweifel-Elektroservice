import type { MetadataRoute } from "next";
import { services, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...services.map((s) => s.slug), "ueber-uns", "kontakt"].map((p) => ({
    url: `${site.url}/${p ? `${p}/` : ""}`,
  }));
}
