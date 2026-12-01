export type MenuCategory = "classicos" | "especiais";

export interface Product {
  id: string;
  name: string;
  description: string;
  /** Preço em R$. */
  price: number;
  image: string;
  category: MenuCategory;
  /** Etiqueta curta, ex: "Mais pedido". */
  tag?: string;
}

export interface Combo {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

/** Hambúrguer em destaque no hero, com o vídeo de montagem. */
export interface HeroFeature {
  productId: string;
  /** Nome do vídeo em ASSEMBLE_VIDEOS. */
  video: "classic" | "bacon";
  /** Linha de detalhe do preparo, exibida no hero. */
  detail: string;
}

export interface Review {
  id: string;
  name: string;
  /** Nota de 0 a 5 (aceita meia estrela, ex: 4.5). */
  rating: number;
  text: string;
  /** Bairro de quem avaliou (opcional). */
  place?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}
