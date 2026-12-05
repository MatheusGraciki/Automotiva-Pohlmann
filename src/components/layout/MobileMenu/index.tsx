"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { navigationItems } from "@/config/navigation";
import { createWhatsAppUrl } from "@/utils/whatsapp";
import "./index.css";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const availableItems = navigationItems.filter((item) => item.available);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <>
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
              {availableItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={closeMenu}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <Button
              className="mobile-navigation-quote"
              href={createWhatsAppUrl()}
              rel="noreferrer"
              target="_blank"
            >
              <WhatsAppIcon />
              Solicitar orçamento
            </Button>
          </nav>
        </Container>
      </div>
    </>
  );
}
