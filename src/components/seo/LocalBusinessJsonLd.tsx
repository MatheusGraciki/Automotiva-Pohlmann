import { services } from "@/app/view/home/components/services/data";
import { company } from "@/config/company";
import { seo } from "@/config/seo";

export function LocalBusinessJsonLd() {
  const { address, instagram, mapsUrl, name, whatsapp } = company;
  const { siteUrl, canonicalUrl, shareImage } = seo;

  const business = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": canonicalUrl && `${canonicalUrl}#oficina`,
    name,
    description: seo.description,
    url: canonicalUrl,
    logo: siteUrl && new URL(seo.logo, siteUrl).href,
    image: shareImage?.url.href,
    telephone: whatsapp.number,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.street}, ${address.number}`,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.postalCode,
      addressCountry: address.countryCode,
    },
    sameAs: instagram ? [instagram.url] : undefined,
    hasMap: mapsUrl,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços de manutenção automotiva",
      itemListElement: services.map(({ title }) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: title },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(business).replace(/</g, "\\u003c"),
      }}
    />
  );
}
