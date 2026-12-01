/**
 * Vídeos de montagem (ingredientes caindo). Formato "alpha empacotado":
 * um MP4 com a imagem colorida na metade de cima e a máscara de transparência
 * na metade de baixo. O componente AlphaVideo recompõe isso via WebGL, o que
 * dá transparência real em todos os navegadores (inclusive Safari e iPhone).
 * Ver README → "Vídeos de montagem".
 */
export const ASSEMBLE_VIDEOS = {
  classic: {
    src: "/videos/burger-assemble-alpha.mp4",
    poster: "/videos/burger-assemble-poster.webp",
    thumb: "/videos/burger-assemble-thumb.webp",
    label: "Ingredientes caindo e montando o Clássico da Casa",
  },
  bacon: {
    src: "/videos/burger-assemble-bacon-alpha.mp4",
    poster: "/videos/burger-assemble-bacon-poster.webp",
    thumb: "/videos/burger-assemble-bacon-thumb.webp",
    label: "Ingredientes caindo e montando o Bacon & Cheddar",
  },
} as const;

export type AssembleVideoName = keyof typeof ASSEMBLE_VIDEOS;
