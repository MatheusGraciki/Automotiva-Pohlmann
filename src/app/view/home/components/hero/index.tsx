import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa6";
import {
  ArrowDown,
  Handshake,
  MapPin,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { company } from "@/config/company";
import "./index.css";

const benefits = [
  { Icon: ShieldCheck, label: "Segurança no seu dia a dia" },
  { Icon: Wrench, label: "Manutenção com qualidade" },
  { Icon: Handshake, label: "Atendimento transparente" },
];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="hero"
      id="inicio"
      tabIndex={-1}
    >
      <Container className="hero-container">
        <div className="hero-intro">
          <p className="hero-eyebrow">Manutenção automotiva</p>
          <h1 className="hero-title" id="hero-title">
            Seu carro em <span>boas mãos.</span>
          </h1>
          <p className="hero-description">
            Manutenção automotiva em {company.address.city}, com segurança e
            transparência para você rodar com tranquilidade.
          </p>

          <div className="hero-actions">
            <div className="hero-action-buttons">
              <Button
                className="hero-quote"
                href={company.whatsapp.url}
                rel="noreferrer"
                target="_blank"
              >
                <FaWhatsapp
                  aria-hidden="true"
                  className="whatsapp-icon"
                  focusable="false"
                />
                Solicitar orçamento
              </Button>
              {company.directionsUrl && (
                <Button
                  className="hero-directions"
                  href={company.directionsUrl}
                  rel="noreferrer"
                  target="_blank"
                  variant="outline"
                >
                  <MapPin aria-hidden="true" />
                  Como chegar
                </Button>
              )}
            </div>
            <a className="hero-services-link" href="#servicos">
              Conhecer nossos serviços
              <ArrowDown aria-hidden="true" size={18} />
            </a>
          </div>
        </div>

        <div className="hero-photo">
          <Image
            alt={`Fachada da ${company.name} em ${company.address.city}, com elevadores na área de manutenção`}
            fetchPriority="high"
            height={820}
            loading="eager"
            src="/images/workshop/fachada-hero.webp"
            width={1086}
          />
        </div>

        <ul className="hero-benefits" role="list">
          {benefits.map(({ Icon, label }) => (
            <li key={label}>
              <Icon aria-hidden="true" size={26} strokeWidth={1.6} />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
