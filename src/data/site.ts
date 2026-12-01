import type { NavLink } from "@/types";

/**
 * Dados da casa. Endereço, telefone, horário e redes são EXEMPLOS —
 * substitua pelos dados reais antes de publicar.
 */
export const siteConfig = {
  name: "Burger House",
  tagline: "hambúrguer de grelha, feito na hora",
  description:
    "Burger House — blend moído no dia, pão brioche assado na casa e batata cortada na hora.",
  locale: "pt-BR",
  currency: "BRL",
  contact: {
    phone: "(11) 91234-5678",
    phoneHref: "tel:+5511912345678",
    whatsappHref: "https://wa.me/5511912345678",
    email: "contato@burgerhouse.com.br",
  },
  address: {
    street: "Av. Pinheiro Machado, 1234",
    district: "Parnaiba, Piaui",
    mapsHref: "https://maps.google.com/?q=Av+Pinheiro+Machado+1234+Parnaiba+Piaui",
  },
  hours: [
    { days: "Ter a qui", time: "18h – 23h" },
    { days: "Sex e sáb", time: "18h – 0h30" },
    { days: "Dom", time: "12h – 22h" },
  ],
  social: {
    instagram: "#",
  },
} as const;

export const navLinks: NavLink[] = [
  { label: "Início", href: "#inicio" },
  { label: "Cardápio", href: "#cardapio" },
  { label: "Nosso preparo", href: "#preparo" },
  { label: "Onde estamos", href: "#contato" },
];
