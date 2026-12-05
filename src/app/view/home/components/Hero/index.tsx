import Image from "next/image";
import { ChevronRight, Handshake, ShieldCheck, Wrench } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { createWhatsAppUrl } from "@/utils/whatsapp";
import "./index.css";

const benefits = [
  { Icon: ShieldCheck, label: "Segurança no seu dia a dia." },
  { Icon: Wrench, label: "Manutenção com qualidade." },
  { Icon: Handshake, label: "Atendimento transparente." },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero" id="inicio">
      <Container className="hero-container">
        <div className="hero-intro">
          <p className="hero-eyebrow">Manutenção automotiva</p>
          <h1 className="hero-title" id="hero-title">
            Seu carro em <span>boas mãos.</span>
          </h1>
          <p className="hero-description">
            Serviços automotivos com qualidade, segurança e transparência para
            você rodar com tranquilidade.
          </p>

          <div className="hero-actions">
            <Button
              className="hero-quote"
              href={createWhatsAppUrl()}
              rel="noreferrer"
              target="_blank"
            >
              <WhatsAppIcon />
              Solicitar orçamento
            </Button>
            <Button
              className="hero-services"
              href="#servicos"
              variant="outline"
            >
              Conhecer nossos serviços
              <ChevronRight aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="hero-photo">
          <Image
            alt="Fachada amarela da Pohlmann Automotiva e área de manutenção com elevadores automotivos"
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
