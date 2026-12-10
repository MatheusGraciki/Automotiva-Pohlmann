import type { Metadata } from "next";
import { Home } from "@/app/view/home";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";
import { seo } from "@/config/seo";

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: seo.canonicalUrl ? { canonical: seo.canonicalUrl } : undefined,
  openGraph: {
    title: seo.title,
    description: seo.description,
    siteName: seo.siteName,
    locale: seo.locale,
    type: "website",
    url: seo.canonicalUrl,
    images: seo.shareImage ? [seo.shareImage] : undefined,
  },
  twitter: {
    card: seo.shareImage ? "summary_large_image" : "summary",
    title: seo.title,
    description: seo.description,
    images: seo.shareImage ? [seo.shareImage] : undefined,
  },
};

export default function Page() {
  return (
    <>
      <Home />
      <LocalBusinessJsonLd />
    </>
  );
}
