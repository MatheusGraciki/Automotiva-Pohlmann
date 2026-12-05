import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { complementaryServices, featuredServices } from "../../data/services";
import { ServiceCard } from "../ServiceCard";
import { ServicesCarousel } from "../ServicesCarousel";
import "./index.css";

const sectionLabel = "Nossos serviços";
const services = [...featuredServices, ...complementaryServices];

export function Services() {
  return (
    <section aria-label={sectionLabel} className="services" id="servicos">
      <Container className="services-layout">
        <SectionHeading
          className="services-heading"
          description="Serviços automotivos essenciais para manter seu veículo em boas condições, com qualidade, segurança e atenção aos detalhes."
          eyebrow={sectionLabel}
          title="Manutenção completa para o seu veículo."
        />

        <ServicesCarousel>
          {services.map((service) => (
            <li key={service.id}>
              <ServiceCard service={service} />
            </li>
          ))}
          {services.map((service, index) => (
            <li
              aria-hidden="true"
              data-loop-start={index === 0 ? "" : undefined}
              inert
              key={`copy-${service.id}`}
            >
              <ServiceCard service={service} />
            </li>
          ))}
        </ServicesCarousel>
      </Container>
    </section>
  );
}
