import { company } from "./company";

const indexable =
  process.env.NODE_ENV === "production" &&
  process.env.SITE_INDEXABLE === "true";

const configuredUrl = readSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

if (indexable && !configuredUrl) {
  throw new Error(
    "Defina NEXT_PUBLIC_SITE_URL antes de habilitar SITE_INDEXABLE.",
  );
}

const siteUrl = indexable ? configuredUrl : undefined;

export const seo = {
  siteName: company.name,
  title: `${company.name} | Oficina mecânica em ${company.address.city}`,
  description: `Oficina mecânica em ${company.address.city} para manutenção automotiva, freios, suspensão, troca de óleo e ar-condicionado. Solicite seu orçamento.`,
  language: "pt-BR",
  locale: "pt_BR",
  siteUrl,
  canonicalUrl: siteUrl?.origin,
  indexable,
  icon: "/images/brand/favicon.png",
  logo: "/images/brand/logo-escuro.png",
  shareImage: siteUrl
    ? {
        url: new URL("/images/workshop/fachada-compartilhamento.jpg", siteUrl),
        width: 1200,
        height: 630,
        alt: `Fachada da oficina ${company.name} em ${company.address.city}`,
        type: "image/jpeg",
      }
    : undefined,
};

function readSiteUrl(value?: string) {
  const origin = value?.trim();
  if (!origin) return undefined;

  if (URL.canParse(origin)) {
    const url = new URL(origin);
    const isHttpsOrigin =
      url.protocol === "https:" && url.href === `${url.origin}/` && !url.port;

    if (isHttpsOrigin && isPublicHostname(url.hostname)) return url;
  }

  throw new Error(
    "NEXT_PUBLIC_SITE_URL deve ser a origem HTTPS do domínio público, sem caminho, credenciais, porta personalizada ou parâmetros.",
  );
}

function isPublicHostname(hostname: string) {
  const domainPattern =
    /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,61}[a-z0-9]$/;
  const reservedDomainPattern =
    /(?:^|\.)(?:localhost|local|test|example|invalid|internal|onion|lan|home|example\.(?:com|net|org))$/;

  return (
    hostname.length <= 253 &&
    domainPattern.test(hostname) &&
    !reservedDomainPattern.test(hostname)
  );
}
