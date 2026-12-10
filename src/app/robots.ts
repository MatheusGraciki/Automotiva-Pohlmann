import type { MetadataRoute } from "next";
import { seo } from "@/config/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: seo.siteUrl && new URL("/sitemap.xml", seo.siteUrl).href,
  };
}
