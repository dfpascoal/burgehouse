"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import clsx from "clsx";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Atraso em ms (para entradas em sequência). */
  delay?: number;
  as?: ElementType;
}

/**
 * Sobe e aparece suavemente quando entra na tela (uma vez).
 *
 * À prova de falha: o HTML do servidor vem VISÍVEL. Só depois que o JS roda é que o
 * elemento é "armado" (escondido) para animar — e só se ainda estiver fora da tela.
 * Se o JS falhar ou demorar, o conteúdo continua aparecendo normalmente.
 */
export function Reveal({ children, className, delay = 0, as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Já visível ao carregar? Não esconde (evita piscar).
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    el.dataset.armed = "";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.shown = "";
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={clsx(
        "transition duration-700 ease-out-soft [&[data-armed]:not([data-shown])]:translate-y-6 [&[data-armed]:not([data-shown])]:opacity-0",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
