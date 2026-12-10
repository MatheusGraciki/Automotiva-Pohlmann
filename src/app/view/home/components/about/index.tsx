import Image from "next/image";
import { BadgeCheck, Handshake, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/sectionHeading";
import { company } from "@/config/company";
import "./index.css";

const commitments = [
  {
    Icon: BadgeCheck,
    title: "Qualidade no serviço",
    description:
      "Atenção aos detalhes e cuidado durante a manutenção do veículo.",
  },
  {
    Icon: Handshake,
    title: "Atendimento próximo e transparente",
    description:
      "Comunicação clara e atendimento voltado às necessidades de cada cliente.",
  },
  {
    Icon: ShieldCheck,
    title: "Compromisso com o seu veículo",
    description:
      "Cuidado com a manutenção, a segurança e o funcionamento do veículo.",
  },
];

export function About() {
  return (
    <section
      aria-labelledby="about-title"
      className="about"
      id="sobre"
      tabIndex={-1}
    >
      <Container className="about-layout">
        <SectionHeading
          className="about-heading"
          eyebrow="Sobre nós"
          title={
            <>
              <span>Pohlmann</span> Automotiva
            </>
          }
          titleId="about-title"
          tone="dark"
        />

        <Image
          alt="Mecânico trabalhando no motor de um Chevrolet sobre um elevador automotivo"
          className="about-photo"
          height={1402}
          loading="lazy"
          src="/images/workshop/sobre-nos-oficina.webp"
          width={1122}
        />

        <div className="about-content">
          <p>
            {`A ${company.name} é uma oficina de manutenção automotiva em ${company.address.city}, com foco na segurança e no cuidado com cada veículo.`}
          </p>
          <p>
            Oferecemos serviços de manutenção preventiva e corretiva, com um
            atendimento próximo, transparente e adequado às necessidades de cada
            cliente.
          </p>

          <ul className="about-commitments" role="list">
            {commitments.map(({ Icon, title, description }) => (
              <li key={title}>
                <Icon aria-hidden="true" size={28} strokeWidth={1.6} />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
