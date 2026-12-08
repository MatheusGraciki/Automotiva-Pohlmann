import Image from "next/image";
import { company } from "@/config/company";
import "./index.css";

export function FooterBrand() {
  const { name } = company;

  return (
    <div>
      <a
        aria-label={`${name} - início`}
        className="site-footer-brand"
        href="#inicio"
      >
        <Image
          alt={name}
          height={151}
          loading="lazy"
          src="/images/brand/logo-claro.png"
          width={596}
        />
      </a>
      <p className="site-footer-description">
        Manutenção automotiva com qualidade, segurança e transparência.
      </p>
    </div>
  );
}
