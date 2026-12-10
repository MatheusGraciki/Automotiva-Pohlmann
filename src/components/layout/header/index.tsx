import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { company } from "@/config/company";
import { availableNavigationItems } from "@/config/navigation";
import { MobileMenu } from "../mobileMenu";
import "./index.css";

export function Header() {
  return (
    <header className="site-header">
      <Container className="site-header-inner">
        <a
          aria-label={`${company.name} - início`}
          className="site-header-brand"
          href="#inicio"
        >
          <Image
            alt={company.name}
            height={151}
            loading="eager"
            src="/images/brand/logo-claro.png"
            width={596}
          />
        </a>

        <nav aria-label="Navegação principal" className="desktop-navigation">
          <ul>
            {availableNavigationItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <Button
          className="site-header-quote"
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

        <MobileMenu
          items={availableNavigationItems}
          quoteUrl={company.whatsapp.url}
        />
      </Container>
    </header>
  );
}
