import { MapPin, Navigation } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { WhatsAppIcon } from "@/components/ui/whatsappIcon";
import { company } from "@/config/company";
import { navigationItems } from "@/config/navigation";
import { createWhatsAppUrl } from "@/utils/whatsapp";
import "./index.css";

function formatPhone(number: string) {
  return number.replace(/^\+?55(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");
}

export function Footer() {
  const { address, directionsUrl, instagram, mapsUrl, name, whatsappNumber } =
    company;
  const locationUrl = directionsUrl ?? mapsUrl;
  const availableItems = navigationItems.filter((item) => item.available);
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer-content">
          <div>
            <a
              aria-label={`${name} - início`}
              className="site-footer-brand"
              href="#inicio"
            >
              <Image
                alt={name}
                height={151}
                loading="lazy"
                src="/images/brand/logo-claro-provisorio.png"
                width={596}
              />
            </a>
            <p className="site-footer-description">
              Manutenção automotiva com qualidade, segurança e transparência.
            </p>
          </div>

          <nav aria-labelledby="footer-navigation-title">
            <h2 id="footer-navigation-title">Navegação</h2>
            <ul role="list">
              {availableItems.map((item) => (
                <li key={item.href}>
                  <a href={`/${item.href}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {(whatsappNumber || instagram || address || locationUrl) && (
            <div>
              <h2>Contato</h2>
              <ul role="list">
                {whatsappNumber && (
                  <li>
                    <a
                      aria-label={`WhatsApp ${formatPhone(whatsappNumber)}`}
                      href={createWhatsAppUrl()}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <WhatsAppIcon />
                      {formatPhone(whatsappNumber)}
                    </a>
                  </li>
                )}
                {instagram && (
                  <li>
                    <a
                      aria-label={`Instagram ${instagram.handle}`}
                      href={instagram.url}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <svg
                        aria-hidden="true"
                        fill="none"
                        focusable="false"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <rect x={2} y={2} width={20} height={20} rx={5} />
                        <circle cx={12} cy={12} r={4} />
                        <circle
                          cx={17.5}
                          cy={6.5}
                          r={1.25}
                          fill="currentColor"
                          stroke="none"
                        />
                      </svg>
                      {instagram.handle}
                    </a>
                  </li>
                )}
                {address && (
                  <li>
                    <address>
                      <MapPin aria-hidden="true" />
                      <span>
                        {address.street}, {address.number}
                        <br />
                        {address.city} – {address.state}
                      </span>
                    </address>
                  </li>
                )}
                {locationUrl && (
                  <li>
                    <a
                      className="site-footer-directions"
                      href={locationUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <Navigation aria-hidden="true" />
                      {directionsUrl ? "Como chegar" : "Abrir no Google Maps"}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        <p className="site-footer-copyright mt-8 border-t border-white/[0.08] py-4">
          © {year} {name}. Todos os direitos reservados.
        </p>
      </Container>
    </footer>
  );
}
