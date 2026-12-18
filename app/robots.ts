import type { MetadataRoute } from "next";
import { SITE } from "@/components/ui/site";

export const dynamic = "force-static";

/* Demo: search engines stay out until SITE.verified is switched on. */
export default function robots(): MetadataRoute.Robots {
  return SITE.verified ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE.url}/sitemap.xml` } : { rules: { userAgent: "*", disallow: "/" } };
}
