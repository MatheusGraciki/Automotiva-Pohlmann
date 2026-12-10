import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/sectionHeading";
import { services } from "./data";
import { ServiceCard } from "./serviceCard";
import { ServicesCarousel } from "./servicesCarousel";
import "./index.css";

export function Services() {
  return (
    <section
      aria-labelledby="services-title"
      className="services"
      id="servicos"
      tabIndex={-1}
    >
      <Container className="services-layout">
        <SectionHeading
          className="services-heading"
          description="Serviços automotivos essenciais para manter seu veículo em boas condições, com qualidade, segurança e atenção aos detalhes."
          eyebrow="Nossos serviços"
          title="Manutenção completa para o seu veículo."
          titleId="services-title"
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
