import type { Review } from "@/types";

/** Avaliações de exemplo — troque por avaliações reais (Google, iFood…). */
export const reviews: Review[] = [
  {
    id: "sofia",
    name: "Sofia M.",
    place: "Pinheiros",
    rating: 5,
    text: "O Bacon & Cheddar chega no ponto certo, com a cebola caramelizada de verdade. Já virou o meu de sexta.",
  },
  {
    id: "joao",
    name: "João O.",
    place: "Vila Madalena",
    rating: 5,
    text: "Pão brioche fresco e a batata não chega murcha no delivery. Atendimento rápido no balcão.",
  },
  {
    id: "ana",
    name: "Ana S.",
    place: "Butantã",
    rating: 4.5,
    text: "Smash bem tostado nas bordas, do jeito que tem que ser. Só achei a fila de sábado longa.",
  },
  {
    id: "lucas",
    name: "Lucas A.",
    place: "Perdizes",
    rating: 4,
    text: "Clássico honesto e bem servido. Peça o molho da casa à parte para a batata.",
  },
];
