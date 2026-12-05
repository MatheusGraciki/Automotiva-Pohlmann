import {
  CircleDot,
  ClipboardCheck,
  Cog,
  Disc3,
  Droplets,
  Snowflake,
  Thermometer,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
};

export const featuredServices: readonly Service[] = [
  {
    id: "ar-condicionado",
    title: "Ar-condicionado",
    description:
      "Manutenção do sistema de climatização para proporcionar conforto durante seus trajetos.",
    image: "/images/services/ar-condicionado.webp",
    icon: Snowflake,
  },
  {
    id: "freios",
    title: "Freios",
    description:
      "Inspeção e manutenção do sistema de frenagem, priorizando a segurança do veículo.",
    image: "/images/services/freios.webp",
    icon: Disc3,
  },
  {
    id: "suspensao",
    title: "Suspensão",
    description:
      "Manutenção dos componentes da suspensão para preservar a estabilidade e o conforto ao dirigir.",
    image: "/images/services/suspensao.webp",
    icon: Wrench,
  },
  {
    id: "troca-de-oleo",
    title: "Troca de óleo",
    description:
      "Substituição do óleo lubrificante para contribuir com a proteção e o funcionamento adequado do motor.",
    image: "/images/services/troca-de-oleo.webp",
    icon: Droplets,
  },
  {
    id: "correia-dentada",
    title: "Correia dentada",
    description:
      "Substituição preventiva da correia dentada, conforme as especificações e recomendações do veículo.",
    image: "/images/services/correia-dentada.webp",
    icon: Cog,
  },
];

export const complementaryServices: readonly Service[] = [
  {
    id: "arrefecimento",
    title: "Arrefecimento",
    description:
      "Manutenção do sistema de arrefecimento para ajudar a manter o motor na temperatura adequada.",
    image: "/images/services/arrefecimento.webp",
    icon: Thermometer,
  },
  {
    id: "balanceamento",
    title: "Balanceamento",
    description:
      "Balanceamento das rodas para ajudar a reduzir vibrações e melhorar o conforto ao dirigir.",
    image: "/images/services/balanceamento.webp",
    icon: CircleDot,
  },
  {
    id: "manutencao-preventiva",
    title: "Manutenção preventiva",
    description:
      "Verificação periódica do veículo para identificar sinais de desgaste e ajudar a prevenir falhas.",
    image: "/images/services/manutencao-preventiva.webp",
    icon: ClipboardCheck,
  },
];
