import type { CSSProperties } from "react";

/** [x %, y inicial %, tamanho px, duração s, atraso s, desvio lateral px, subida px] */
export type Ember = [number, number, number, number, number, number, number];

/**
 * Faíscas de brasa subindo. Valores fixos (não aleatórios) para não variar entre
 * servidor e navegador. Só transform/opacity; com "reduzir movimento", somem.
 */
export function Embers({ items }: { items: Ember[] }) {
  return (
    <>
      {items.map(([x, y, size, dur, delay, dx, rise], i) => (
        <span
          key={i}
          aria-hidden="true"
          className="pointer-events-none absolute animate-[ember-rise_var(--dur)_linear_infinite_both] rounded-full bg-mostarda shadow-[0_0_6px_2px_color-mix(in_oklab,var(--color-brasa-500)_80%,transparent)]"
          style={
            {
              left: `${x}%`,
              top: `${y}%`,
              width: size,
              height: size,
              "--dur": `${dur}s`,
              "--dx": `${dx}px`,
              "--rise": `${rise}px`,
              animationDelay: `${delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </>
  );
}
