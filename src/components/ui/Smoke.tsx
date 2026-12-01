import clsx from "clsx";
import type { CSSProperties } from "react";

interface SmokeProps {
  /** Textura (gerada em scripts/make-smoke.py). */
  texture: "back" | "front";
  /** Tipo de movimento contínuo. */
  motion?: "drift" | "drift-reverse" | "rise";
  /** Duração de um ciclo, em segundos (vai e volta). */
  duration?: number;
  className?: string;
  /** Deslocamento/opacidade extra (ex: ligado ao scroll). Aplicado por fora do movimento. */
  style?: CSSProperties;
}

/**
 * Camada de fumaça com movimento contínuo em CSS. Várias camadas em velocidades e
 * direções diferentes dão profundidade. Só transform/opacity (GPU), sem filtros.
 *
 * A camada é mais alta que a seção (sobra embaixo) para que, ao subir com o scroll,
 * nunca apareça a borda de baixo da textura.
 */
export function Smoke({ texture, motion = "drift", duration = 24, className, style }: SmokeProps) {
  const keyframes = { drift: "smoke-drift", "drift-reverse": "smoke-drift-reverse", rise: "smoke-rise" }[motion];
  return (
    <div
      aria-hidden="true"
      className={clsx("pointer-events-none absolute inset-x-0 top-0 -bottom-1/2 overflow-hidden", className)}
      style={style}
    >
      <div
        className="absolute inset-[-15%] bg-cover bg-center will-change-transform"
        style={{
          backgroundImage: `url(/images/fx/smoke-${texture}.webp)`,
          animation: `${keyframes} ${duration}s ease-in-out infinite alternate`,
        }}
      />
    </div>
  );
}
