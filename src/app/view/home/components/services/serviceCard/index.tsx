import Image from "next/image";
import type { Service } from "../../../data/services";
import "./index.css";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({
  service: { description, icon: Icon, image, title },
}: ServiceCardProps) {
  return (
    <article className="service-card">
      <Image
        alt=""
        className="service-card-photo"
        fill
        loading="lazy"
        src={image}
      />
      <div className="service-card-content">
        <Icon aria-hidden="true" size={28} strokeWidth={1.75} />
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}
