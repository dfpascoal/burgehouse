import Image from "next/image";
import clsx from "clsx";
import type { CSSProperties } from "react";
import { Embers, type Ember } from "./Embers";

/**
 * Foto "viva" da grelha (cinemagraph feito no código, sem IA):
 *  1. zoom lento da câmera
 *  2. luz do fogo tremulando onde estão as chamas
 *  3. fumaça subindo (mesma textura do hero)
 *  4. faíscas de brasa subindo da grelha
 * Só transform/opacity → leve. Com "reduzir movimento", tudo fica parado (regra global).
 *
 * Posições das chamas/faíscas calibradas para public/images/preparo/grelha.webp.
 * Ao trocar a foto, ajuste FLAMES e EMBERS.
 */

/** Chamas da foto: posição (% do quadro), tamanho e ritmo da tremulação. */
const FLAMES = [
  { left: "8%", top: "52%", w: "48%", h: "26%", dur: "2.3s", delay: "0s" },
  { left: "26%", top: "40%", w: "26%", h: "26%", dur: "1.7s", delay: "-0.6s" },
  { left: "88%", top: "50%", w: "16%", h: "14%", dur: "2.9s", delay: "-1.1s" },
];

/** Faíscas: [x %, y inicial %, tamanho px, duração s, atraso s, desvio lateral px, subida px] */
const EMBERS: Ember[] = [
  [18, 66, 3, 4.2, 0, 14, 260],
  [27, 60, 2, 3.4, -1.2, -10, 220],
  [33, 64, 3, 5.1, -2.6, 22, 300],
  [38, 56, 2, 3.8, -0.4, -18, 240],
  [42, 62, 2, 4.6, -3.1, 8, 280],
  [24, 70, 2, 5.6, -4.0, -6, 320],
  [46, 58, 3, 4.0, -1.8, 26, 250],
  [14, 62, 2, 3.6, -2.2, 18, 200],
  [55, 60, 2, 5.0, -0.9, -14, 270],
  [62, 64, 2, 4.4, -3.6, 10, 230],
  [30, 52, 2, 3.2, -2.9, -22, 210],
  [90, 56, 2, 4.8, -1.5, -12, 240],
  [72, 62, 2, 5.4, -4.4, 16, 290],
  [36, 68, 3, 4.1, -0.2, -4, 330],
];

interface LivingPhotoProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}

export function LivingPhoto({ src, alt, className, sizes }: LivingPhotoProps) {
  return (
    <div className={clsx("relative isolate overflow-hidden bg-ink-950", className)}>
      {/* 1. Foto com zoom lento */}
      <div className="absolute inset-0 animate-[ken-burns_20s_ease-in-out_infinite_alternate] will-change-transform">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>

      {/* 2. Luz do fogo tremulando */}
      {FLAMES.map((f, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="pointer-events-none absolute animate-[fire-flicker_var(--dur)_linear_infinite] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-mostarda)_60%,transparent),color-mix(in_oklab,var(--color-brasa-500)_25%,transparent)_55%,transparent)] mix-blend-screen"
          style={
            {
              left: f.left,
              top: f.top,
              width: f.w,
              height: f.h,
              "--dur": f.dur,
              animationDelay: f.delay,
            } as CSSProperties
          }
        />
      ))}

      {/* 3. Fumaça subindo (só na metade de cima) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-3/4 mask-[linear-gradient(to_bottom,black_45%,transparent)]"
      >
        <div
          className="absolute inset-[-20%] animate-[smoke-rise_16s_ease-in-out_infinite_alternate] bg-cover bg-center opacity-40 will-change-transform"
          style={{ backgroundImage: "url(/images/fx/smoke-front.webp)" }}
        />
      </div>

      {/* 4. Faíscas de brasa */}
      <Embers items={EMBERS} />
    </div>
  );
}
