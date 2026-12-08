import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/sectionHeading";
import { complementaryServices, featuredServices } from "../../data/services";
import { ServiceCard } from "./serviceCard";
import { ServicesCarousel } from "./servicesCarousel";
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
            <ServiceCard key={service.id} service={service} />
          ))}
        </ServicesCarousel>
      </Container>
    </section>
  );
}
