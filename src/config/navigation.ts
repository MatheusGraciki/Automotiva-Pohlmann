type NavigationItem = {
  label: string;
  href: `#${string}`;
  available: boolean;
};

const navigationItems = [
  { label: "Início", href: "#inicio", available: true },
  { label: "Serviços", href: "#servicos", available: true },
  { label: "Sobre nós", href: "#sobre", available: true },
  { label: "Contato", href: "#contato", available: true },
] as const satisfies readonly NavigationItem[];

export const availableNavigationItems = navigationItems.filter(
  (item) => item.available,
);
