import Image from "next/image";
import { BadgeCheck, Handshake, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import "./About.css";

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
    <section aria-labelledby="about-title" className="about" id="sobre">
      <Container className="about-layout">
        <SectionHeading
          className="about-heading"
          eyebrow="Sobre nós"
          title={
            <>
              Automotiva <span>Pohlmann</span>
            </>
          }
          titleId="about-title"
          tone="dark"
        />

        <Image
          alt="Chevrolet com o capô aberto no elevador da Pohlmann Automotiva"
          className="about-photo"
          height={1433}
          loading="lazy"
          src="/images/workshop/chevrolet-em-manutencao.webp"
          width={1170}
        />

        <div className="about-content">
          <p>
            A Pohlmann Automotiva é uma oficina dedicada à manutenção
            automotiva, com foco na segurança, na qualidade dos serviços e no
            cuidado com cada veículo.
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
