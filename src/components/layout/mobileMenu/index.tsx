"use client";

import { useEffect, useRef, useState, type FocusEvent } from "react";
import { Menu, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { availableNavigationItems } from "@/config/navigation";
import "./index.css";

export function MobileMenu({
  items,
  quoteUrl,
}: {
  items: typeof availableNavigationItems;
  quoteUrl: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const desktop = window.matchMedia("(width >= 60rem)");
    function closeOnDesktop() {
      if (desktop.matches) setIsOpen(false);
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [isOpen]);

  function closeOnBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
  }

  return (
    <div
      className="site-header-mobile"
      onBlur={closeOnBlur}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          setIsOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <button
        ref={menuButtonRef}
        aria-label={
          isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
        }
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="site-header-menu-toggle"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <div
        className="site-header-mobile-panel"
        hidden={!isOpen}
        id="mobile-navigation"
      >
        <Container>
          <nav aria-label="Navegação principal" className="mobile-navigation">
            <ul className="mobile-navigation-links">
              {items.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => setIsOpen(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <Button
              className="mobile-navigation-quote"
              href={quoteUrl}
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
          </nav>
        </Container>
      </div>
    </div>
  );
}
