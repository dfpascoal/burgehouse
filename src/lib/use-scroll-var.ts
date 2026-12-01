"use client";

import { useEffect, type RefObject } from "react";

type ScrollMode =
  /** 0 com o topo do elemento no topo da tela → 1 quando o elemento saiu por cima (ex: hero). */
  | "exit"
  /** 0 quando o elemento entra por baixo → 1 quando sai por cima (ex: imagens no meio da página). */
  | "through";

/**
 * Scrollytelling sem re-render: escreve o progresso do scroll (0 a 1) numa variável CSS
 * no elemento (padrão `--p`). Os filhos usam `calc(var(--p) * …)` em transform/opacity,
 * então tudo roda na GPU. Com "reduzir movimento", o valor fica parado.
 */
export function useScrollVar(
  ref: RefObject<HTMLElement | null>,
  { mode = "through", name = "--p" }: { mode?: ScrollMode; name?: string } = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.style.setProperty(name, mode === "exit" ? "0" : "0.5");
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = mode === "exit" ? -rect.top / rect.height : (vh - rect.top) / (vh + rect.height);
      const p = Math.min(1, Math.max(0, raw));
      el.style.setProperty(name, p.toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, mode, name]);
}
