import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { navigationItems } from "@/config/navigation";
import { createWhatsAppUrl } from "@/utils/whatsapp";
import { MobileMenu } from "../MobileMenu";
import "./index.css";

export function Header() {
  const availableItems = navigationItems.filter((item) => item.available);

  return (
    <header className="site-header">
      <Container className="site-header-inner">
        <a
          aria-label="Pohlmann Automotiva - início"
          className="site-header-brand"
          href="#inicio"
        >
          <Image
            alt="Pohlmann Automotiva"
            height={151}
            priority
            src="/images/brand/logo-claro-provisorio.png"
            width={596}
          />
        </a>

        <nav aria-label="Navegação principal" className="desktop-navigation">
          <ul>
            {availableItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <Button
          className="site-header-quote"
          href={createWhatsAppUrl()}
          rel="noreferrer"
          target="_blank"
        >
          <WhatsAppIcon />
          Solicitar orçamento
        </Button>

        <MobileMenu />
      </Container>
    </header>
  );
}
