export type NavigationItem = {
  label: string;
  href: `#${string}`;
  available: boolean;
};

export const navigationItems = [
  { label: "Início", href: "#inicio", available: true },
  { label: "Serviços", href: "#servicos", available: false },
  { label: "Sobre nós", href: "#sobre", available: false },
  { label: "Avaliações", href: "#avaliacoes", available: false },
  { label: "Contato", href: "#contato", available: false },
] as const satisfies readonly NavigationItem[];
