"use client";

import { useId, useState, type CSSProperties } from "react";
import clsx from "clsx";
import styles from "./AnimatedBurger.module.css";

/** Atraso (em segundos) de cada camada — ordem de baixo para cima. */
const T = {
  bottomBun: 0,
  patty: 0.25,
  cheese: 0.5,
  drips: 1.2,
  tomato: 0.75,
  lettuce: 1.0,
  topBun: 1.25,
  seeds: 1.65,
  steam: 2.2,
};

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/** Posição (x, y, rotação) de cada semente de gergelim no pão de cima. */
const SEEDS: [number, number, number][] = [
  [112, 104, -25],
  [142, 95, -8],
  [172, 97, 10],
  [200, 108, 28],
  [96, 126, -35],
  [126, 120, -15],
  [158, 115, 5],
  [188, 126, 20],
  [218, 134, 35],
  [144, 138, -5],
];

interface AnimatedBurgerProps {
  className?: string;
  /** Mostra o botão para tocar a animação de novo. */
  showReplay?: boolean;
}

export function AnimatedBurger({ className, showReplay = false }: AnimatedBurgerProps) {
  // Mudar a key remonta o SVG e reinicia todas as animações CSS.
  const [playKey, setPlayKey] = useState(0);
  const uid = useId().replace(/:/g, "");
  const bunGrad = `bun-${uid}`;
  const bottomGrad = `bottom-${uid}`;
  const pattyGrad = `patty-${uid}`;

  return (
    <div className={clsx("flex flex-col items-center gap-6", className)}>
      <svg
        key={playKey}
        viewBox="0 0 300 300"
        className={styles.svg}
        role="img"
        aria-label="Hambúrguer sendo montado: pão, carne, queijo, tomate, alface e pão com gergelim"
      >
        <defs>
          <linearGradient id={bunGrad} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F9B45A" />
            <stop offset="0.6" stopColor="#F4821F" />
            <stop offset="1" stopColor="#DC6D0E" />
          </linearGradient>
          <linearGradient id={bottomGrad} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F7A84A" />
            <stop offset="1" stopColor="#DC6D0E" />
          </linearGradient>
          <linearGradient id={pattyGrad} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8A4B26" />
            <stop offset="1" stopColor="#5A2F17" />
          </linearGradient>
        </defs>

        {/* Sombra no chão */}
        <ellipse className={styles.shadow} cx="150" cy="268" rx="112" ry="10" fill="#231F1D" fillOpacity="0.14" />

        <g className={styles.float}>
          {/* Pão de baixo */}
          <g className={styles.layer} style={delay(T.bottomBun)}>
            <path
              d="M58 222 H242 a12 12 0 0 1 12 12 v2 c0 16 -16 24 -34 24 H80 c-18 0 -34 -8 -34 -24 v-2 a12 12 0 0 1 12 -12 Z"
              fill={`url(#${bottomGrad})`}
            />
            <path d="M58 228 H242" stroke="#F9C98A" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          </g>

          {/* Carne */}
          <g className={styles.layer} style={delay(T.patty)}>
            <rect x="48" y="192" width="204" height="32" rx="16" fill={`url(#${pattyGrad})`} />
            <path d="M66 199 H234" stroke="#A35A2E" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
            {[70, 96, 124, 152, 180, 206, 230].map((x, i) => (
              <circle key={x} cx={x} cy={i % 2 ? 213 : 209} r="2.2" fill="#3E1F0E" opacity="0.6" />
            ))}
          </g>

          {/* Queijo */}
          <g className={styles.layer} style={delay(T.cheese)}>
            <path d="M42 184 H258 L250 196 H50 Z" fill="#FFC12E" />
            <path d="M48 186 H252" stroke="#FFE08A" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          {/* Queijo escorrendo */}
          <g className={styles.drips} style={delay(T.drips)} fill="#FFC12E">
            <path d="M70 194 q7 0 8 12 q-1 8 -8 8 q-7 0 -8 -8 q1 -12 8 -12 Z" />
            <path d="M134 194 q6 0 7 9 q-1 6 -7 6 q-6 0 -7 -6 q1 -9 7 -9 Z" />
            <path d="M206 194 q8 0 9 15 q-1 9 -9 9 q-8 0 -9 -9 q1 -15 9 -15 Z" />
          </g>

          {/* Tomate */}
          <g className={styles.layer} style={delay(T.tomato)}>
            <rect x="58" y="168" width="88" height="17" rx="8.5" fill="#E2412B" />
            <rect x="154" y="168" width="88" height="17" rx="8.5" fill="#E2412B" />
            <path d="M70 172 H134 M166 172 H230" stroke="#F47A60" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Alface */}
          <g className={styles.layer} style={delay(T.lettuce)}>
            <path
              d="M42 166 q13.5 -14 27 0 t27 0 t27 0 t27 0 t27 0 t27 0 t27 0 t27 0 v6 q-13.5 -10 -27 0 t-27 0 t-27 0 t-27 0 t-27 0 t-27 0 t-27 0 t-27 0 Z"
              fill="#6CC24A"
              stroke="#4E9A2A"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>

          {/* Pão de cima */}
          <g className={styles.layer} style={delay(T.topBun)}>
            <path
              d="M42 158 C42 102 92 76 150 76 C208 76 258 102 258 158 Q258 168 248 168 H52 Q42 168 42 158 Z"
              fill={`url(#${bunGrad})`}
            />
            <ellipse cx="104" cy="104" rx="30" ry="10" fill="#FFFFFF" opacity="0.28" transform="rotate(-24 104 104)" />
          </g>

          {/* Gergelim */}
          {SEEDS.map(([x, y, r], i) => (
            <ellipse
              key={`${x}-${y}`}
              className={styles.seed}
              style={delay(T.seeds + i * 0.05)}
              cx={x}
              cy={y}
              rx="5.5"
              ry="2.8"
              fill="#FFF3DC"
              transform={`rotate(${r} ${x} ${y})`}
            />
          ))}
        </g>

        {/* Vapor */}
        <g fill="none" stroke="#D1C7BC" strokeWidth="4" strokeLinecap="round">
          <path className={styles.steam} style={delay(T.steam)} d="M118 62 c-8 -9 8 -16 0 -26" />
          <path className={styles.steam} style={delay(T.steam + 0.5)} d="M150 56 c-8 -9 8 -16 0 -26" />
          <path className={styles.steam} style={delay(T.steam + 1)} d="M182 62 c-8 -9 8 -16 0 -26" />
        </g>
      </svg>

      {showReplay && (
        <button
          type="button"
          onClick={() => setPlayKey((k) => k + 1)}
          className="rounded-sm border border-ink-600 px-4 py-2.5 text-sm font-semibold text-cream transition-colors hover:border-brasa-500"
        >
          Montar de novo
        </button>
      )}
    </div>
  );
}
