import { Clock, MapPin, Navigation } from "lucide-react";
import Image from "next/image";
import { FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/sectionHeading";
import { company } from "@/config/company";
import "./index.css";

export function Contact() {
  const {
    address,
    directionsUrl,
    instagram,
    mapsEmbedUrl,
    mapsUrl,
    openingHours,
    whatsapp,
  } = company;
  const locationUrl = directionsUrl ?? mapsUrl;

  return (
    <section
      aria-labelledby="contact-title"
      className="contact"
      id="contato"
      tabIndex={-1}
    >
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
                <FaWhatsapp aria-hidden="true" focusable="false" />
                WhatsApp
              </dt>
              <dd>
                <a href={whatsapp.url} rel="noreferrer" target="_blank">
                  {whatsapp.displayNumber}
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
                  <FaInstagram aria-hidden="true" focusable="false" />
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
            <Button href={whatsapp.url} rel="noreferrer" target="_blank">
              <FaWhatsapp
                aria-hidden="true"
                className="whatsapp-icon"
                focusable="false"
              />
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
