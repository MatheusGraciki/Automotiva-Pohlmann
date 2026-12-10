type Company = {
  name: string;
  whatsapp: {
    number: `+${number}`;
    displayNumber: string;
    quoteMessage: string;
    url: string;
  };
  instagram?: { handle: string; url: string };
  address: {
    street: string;
    number: string;
    neighborhood: string;
    city: string;
    state: string;
    countryCode: string;
    postalCode?: string;
  };
  openingHours?: readonly { days: string; hours: string }[];
  mapsEmbedUrl?: string;
  mapsUrl?: string;
  directionsUrl?: string;
};

const whatsapp = {
  number: "+5547984887361",
  displayNumber: "(47) 98488-7361",
  quoteMessage:
    "Olá! Gostaria de solicitar um orçamento para um serviço na Pohlmann Automotiva.",
} as const;

const address = {
  street: "Rua Augusto Schmidt",
  number: "202",
  neighborhood: "Floresta",
  city: "Joinville",
  state: "SC",
  countryCode: "BR",
  postalCode: "89212-300",
};
const directions = new URLSearchParams({
  api: "1",
  destination: `${address.street}, ${address.number}, ${address.city} - ${address.state}, ${address.postalCode}, ${address.countryCode}`,
});

export const company: Company = {
  name: "Pohlmann Automotiva",
  whatsapp: {
    ...whatsapp,
    url: `https://wa.me/${whatsapp.number.slice(1)}?text=${encodeURIComponent(whatsapp.quoteMessage)}`,
  },
  address,
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3575.459850189644!2d-48.847278224130676!3d-26.343984676990498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94deb11367c58f13%3A0xf4baa496fbfe7890!2sPohlmann%20Automotiva!5e0!3m2!1spt-BR!2sbr!4v1796671477011!5m2!1spt-BR!2sbr",
  mapsUrl: "https://maps.google.com/?cid=17634588259302406288",
  directionsUrl: `https://www.google.com/maps/dir/?${directions}`,
  instagram: {
    handle: "@pohlmannautomotiva",
    url: "https://www.instagram.com/pohlmannautomotiva/",
  },
};
