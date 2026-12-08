import { Camera, Clock, MapPin, Navigation } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/sectionHeading";
import { WhatsAppIcon } from "@/components/ui/whatsappIcon";
import { company } from "@/config/company";
import { createWhatsAppUrl } from "@/utils/whatsapp";
import "./index.css";

function formatPhone(number: string) {
  return number.replace(/^55(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");
}

export function Contact() {
  const {
    address,
    directionsUrl,
    instagram,
    mapsEmbedUrl,
    mapsUrl,
    openingHours,
  } = company;
  const locationUrl = directionsUrl ?? mapsUrl;
  const whatsappUrl = createWhatsAppUrl();

  return (
    <section aria-labelledby="contact-title" className="contact" id="contato">
      <Container className="contact-layout">
        <div className="contact-content">
          <SectionHeading
            className="contact-heading"
            description={`Entre em contato com a ${company.name} para tirar dúvidas, solicitar um orçamento ou agendar o atendimento do seu veículo.`}
            eyebrow="Localização e contato"
            title="Estamos prontos para atender você."
            titleId="contact-title"
          />

          <dl className="contact-details">
            {address && (
              <div className="contact-detail">
                <dt>
                  <MapPin aria-hidden="true" size={24} />
                  Endereço
                </dt>
                <dd>
                  <address>
                    {address.street}, {address.number} · {address.neighborhood}
                    <br />
                    {address.city} – {address.state}
                    {address.postalCode && ` · CEP ${address.postalCode}`}
                  </address>
                </dd>
              </div>
            )}

            <div className="contact-detail">
              <dt>
                <WhatsAppIcon />
                WhatsApp
              </dt>
              <dd>
                <a href={whatsappUrl} rel="noreferrer" target="_blank">
                  {formatPhone(company.whatsappNumber)}
                </a>
              </dd>
            </div>

            {openingHours?.length ? (
              <div className="contact-detail">
                <dt>
                  <Clock aria-hidden="true" size={24} />
                  Horário de atendimento
                </dt>
                <dd>
                  <ul className="contact-hours" role="list">
                    {openingHours.map(({ days, hours }) => (
                      <li key={days}>
                        {days} · {hours}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ) : null}

            {instagram && (
              <div className="contact-detail">
                <dt>
                  <Camera aria-hidden="true" size={24} />
                  Instagram
                </dt>
                <dd>
                  <a href={instagram.url} rel="noreferrer" target="_blank">
                    {instagram.handle}
                  </a>
                </dd>
              </div>
            )}
          </dl>

          <div className="contact-actions">
            <Button href={whatsappUrl} rel="noreferrer" target="_blank">
              <WhatsAppIcon />
              Solicitar orçamento
            </Button>
            {locationUrl && (
              <Button
                href={locationUrl}
                rel="noreferrer"
                target="_blank"
                variant="outline"
              >
                <Navigation aria-hidden="true" />
                {directionsUrl ? "Como chegar" : "Abrir no Google Maps"}
              </Button>
            )}
          </div>
        </div>

        {mapsEmbedUrl ? (
          <iframe
            allowFullScreen
            className="contact-map"
            loading="lazy"
            referrerPolicy="no-referrer"
            src={mapsEmbedUrl}
            title={`Localização da ${company.name} no Google Maps`}
          />
        ) : (
          <Image
            alt={`Fachada amarela e entrada da oficina ${company.name}`}
            className="contact-photo"
            height={820}
            src="/images/workshop/fachada-hero.webp"
            width={1086}
          />
        )}
      </Container>
    </section>
  );
}
