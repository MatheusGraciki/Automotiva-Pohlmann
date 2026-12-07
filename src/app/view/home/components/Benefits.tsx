import {
  ClipboardCheck,
  ShieldCheck,
  UsersRound,
  Warehouse,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import "./Benefits.css";

const benefits = [
  {
    id: "estrutura",
    Icon: Warehouse,
    title: "Estrutura adequada",
    description:
      "Ambiente organizado e equipado para atender às necessidades de manutenção do seu veículo.",
  },
  {
    id: "servico",
    Icon: ShieldCheck,
    title: "Serviço confiável",
    description:
      "Atenção aos detalhes e responsabilidade durante a execução dos serviços automotivos.",
  },
  {
    id: "atendimento",
    Icon: UsersRound,
    title: "Atendimento personalizado",
    description:
      "Orientação e atendimento de acordo com as necessidades de cada cliente e veículo.",
  },
  {
    id: "prevencao",
    Icon: ClipboardCheck,
    title: "Manutenção preventiva",
    description:
      "Cuidados periódicos que ajudam a identificar desgastes e prevenir falhas no veículo.",
  },
] as const;

export function Benefits() {
  return (
    <section
      aria-labelledby="benefits-title"
      className="benefits"
      id="diferenciais"
    >
      <Container className="benefits-layout">
        <SectionHeading
          className="benefits-heading"
          description="Estrutura de oficina e orientação para manter seu veículo em dia."
          eyebrow="Nossos diferenciais"
          title="Por que escolher a Pohlmann Automotiva?"
          titleId="benefits-title"
        />

        <ul className="benefits-list" role="list">
          {benefits.map(({ id, Icon, title, description }) => (
            <li className="benefits-item" key={id}>
              <Icon aria-hidden="true" size={36} strokeWidth={1.75} />
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
