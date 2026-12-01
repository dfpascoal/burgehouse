"use client";

import { useEffect, useRef } from "react";
import clsx from "clsx";

interface BurgerVideoProps {
  className?: string;
}

/**
 * Vídeo em loop do cheeseburger na mesa (gerado com IA a partir de
 * Fotos/Duplo cheeseburger e cola gelada-4.png). Preenche o contêiner (object-cover).
 * Sem som, em loop e com playsInline → autoplay permitido no celular.
 * Com "reduzir movimento", fica só a imagem estática (poster).
 */
export function BurgerVideo({ className }: BurgerVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.play().catch(() => {});
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="metadata"
      poster="/videos/burger-hero-poster.jpg"
      aria-label="Cheeseburger duplo com queijo derretendo e refrigerante gelado numa mesa do salão"
      className={clsx("block size-full object-cover", className)}
    >
      <source src="/videos/burger-hero.webm" type="video/webm" />
      <source src="/videos/burger-hero.mp4" type="video/mp4" />
    </video>
  );
}
