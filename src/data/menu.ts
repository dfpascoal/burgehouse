import type { Combo, HeroFeature, MenuCategory, Product } from "@/types";

/** Preços em R$ (valores de exemplo — ajuste conforme o cardápio real). */
export const menu: Product[] = [
  {
    id: "classico",
    name: "Clássico da Casa",
    description: "Blend de 160 g, molho da casa, alface, tomate e pão brioche.",
    price: 32.9,
    image: "/images/menu/special.webp",
    category: "classicos",
    tag: "Mais pedido",
  },
  {
    id: "bacon-cheddar",
    name: "Bacon & Cheddar",
    description: "Blend de 180 g, cheddar cremoso, bacon crocante, cebola caramelizada, rúcula e tomate.",
    price: 38.5,
    image: "/images/menu/bacon-cheddar.webp",
    category: "especiais",
    tag: "Da casa",
  },
  {
    id: "double",
    name: "Duplo Cheese",
    description: "Dois blends de 120 g, queijo prato em dobro, bacon, cebola grelhada e molho especial.",
    price: 39.9,
    image: "/images/menu/double.webp",
    category: "classicos",
  },
  {
    id: "smash",
    name: "Smash Clássico",
    description: "Dois smashes de 90 g, queijo prato, picles e molho da casa.",
    price: 34.9,
    image: "/images/menu/smash.webp",
    category: "classicos",
  },
  {
    id: "bbq",
    name: "Barbecue Bacon",
    description: "Blend Angus de 180 g, bacon, queijo prato, barbecue da casa e cebola grelhada.",
    price: 39.9,
    image: "/images/menu/bbq.webp",
    category: "especiais",
  },
  {
    id: "jalapeno",
    name: "Jalapeño",
    description: "Blend de 160 g, pepper jack, jalapeño fresco, cebola crispy e maionese de sriracha.",
    price: 37.9,
    image: "/images/menu/jalapeno.webp",
    category: "especiais",
    tag: "Picante",
  },
  {
    id: "mushroom",
    name: "Suíço com Cogumelos",
    description: "Blend de 160 g, cogumelos salteados, queijo suíço e maionese de alho.",
    price: 37.9,
    image: "/images/menu/mushroom.webp",
    category: "especiais",
  },
  {
    id: "chicken",
    name: "Frango com Abacate",
    description: "Sobrecoxa empanada, abacate, alface, tomate e maionese de chipotle.",
    price: 36.9,
    image: "/images/menu/chicken.webp",
    category: "especiais",
  },
  {
    id: "veggie",
    name: "Vegetariano da Horta",
    description: "Hambúrguer de grão-de-bico e legumes, alface, tomate, cebola roxa e iogurte com ervas.",
    price: 34.9,
    image: "/images/menu/veggie.webp",
    category: "especiais",
  },
];

export const menuCategories: { id: MenuCategory | "todos"; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "classicos", label: "Clássicos" },
  { id: "especiais", label: "Especiais" },
];

export const comboPack: Combo = {
  id: "combo-casa",
  name: "Combo da Casa",
  description: "Clássico da Casa + batata cortada na hora + refrigerante 350 ml.",
  price: 49.9,
  image: "/images/promo/combo-pack.webp",
};

/** Hambúrgueres do hero, cada um com seu vídeo de montagem. */
export const heroFeatures: HeroFeature[] = [
  {
    productId: "bacon-cheddar",
    video: "bacon",
    detail: "Blend de 180 g moído no dia, pão brioche assado na casa e batata frita na hora.",
  },
  {
    productId: "classico",
    video: "classic",
    detail: "O primeiro do cardápio: grelha bem quente, molho da casa e nada de firula.",
  },
];

export function getProduct(id: string): Product {
  const product = menu.find((p) => p.id === id);
  if (!product) throw new Error(`Produto não encontrado: ${id}`);
  return product;
}
