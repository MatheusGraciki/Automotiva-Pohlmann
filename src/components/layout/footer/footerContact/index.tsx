import { MapPin } from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { company } from "@/config/company";
import "./index.css";

export function FooterContact() {
  const { address, instagram, whatsapp } = company;

  return (
    <div className="site-footer-contact">
      <h2>Contato</h2>
      <ul role="list">
        <li>
          <a
            aria-label={`WhatsApp ${whatsapp.displayNumber}`}
            href={whatsapp.url}
            rel="noreferrer"
            target="_blank"
          >
            <FaWhatsapp aria-hidden="true" focusable="false" />
            {whatsapp.displayNumber}
          </a>
        </li>
        {instagram && (
          <li>
            <a
              aria-label={`Instagram ${instagram.handle}`}
              href={instagram.url}
              rel="noreferrer"
              target="_blank"
            >
              <FaInstagram aria-hidden="true" focusable="false" />
              {instagram.handle}
            </a>
          </li>
        )}
        {address && (
          <li>
            <address>
              <MapPin aria-hidden="true" />
              <span>
                {address.street}, {address.number}
                <br />
                {address.city} – {address.state}
              </span>
            </address>
          </li>
        )}
      </ul>
    </div>
  );
}
