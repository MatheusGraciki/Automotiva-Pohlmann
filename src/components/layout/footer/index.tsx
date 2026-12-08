import { Container } from "@/components/ui/container";
import { company } from "@/config/company";
import { FooterBrand } from "./footerBrand";
import { FooterContact } from "./footerContact";
import { FooterNavigation } from "./footerNavigation";
import "./index.css";

export function Footer() {
  const { name } = company;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer-content">
          <FooterBrand />
          <FooterNavigation />
          <FooterContact />
        </div>

        <p className="site-footer-copyright mt-8 border-t border-white/[0.08] py-4">
          © {year} {name}. Todos os direitos reservados.
        </p>
      </Container>
    </footer>
  );
}
