"use client";

import { useRef } from "react";
import clsx from "clsx";
import { useScrollVar } from "@/lib/use-scroll-var";
import { LivingPhoto } from "@/components/ui/LivingPhoto";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Foto da seção (grelha/cozinha). Enquanto for null, a seção fica só com texto e os
 * passos lado a lado. Para ativar: salve em public/images/preparo/ e coloque o caminho aqui.
 */
// Origem: foto enviada pelo cliente ("Fotos/Hambúrgueres na grelha com fumaça.png").
// ATENÇÃO: tirada do Pinterest — SEM licença confirmada. Não publicar assim: achar o dono
// (Google Lens / TinEye) e confirmar a licença, ou trocar por foto do Unsplash/Pexels.
const PREPARO_IMAGE = {
  src: "/images/preparo/grelha.webp",
  alt: "Quatro hambúrgueres crus selando na grelha, com chamas e fumaça subindo",
} as { src: string; alt: string } | null;

const steps = [
  {
    title: "Blend moído no dia",
    text: "Acém e peito moídos toda manhã, porcionados na hora e selados na grelha, em fogo alto. Sem congelar.",
  },
  {
    title: "Pão brioche da casa",
    text: "Assado aqui, com manteiga. Vai para a grelha só no momento de montar, para chegar quente e firme.",
  },
  {
    title: "Batata cortada na hora",
    text: "Descascada e cortada no turno, frita duas vezes. Por isso sai sequinha até no delivery.",
  },
];

/** "Nosso preparo": passos do preparo + foto da grelha (com parallax leve no scroll). */
export function Preparo() {
  const ref = useRef<HTMLElement>(null);
  useScrollVar(ref, { mode: "through" });
  const hasImage = PREPARO_IMAGE !== null;

  return (
    <section
      id="preparo"
      ref={ref}
      aria-labelledby="preparo-title"
      className="relative scroll-mt-20 overflow-hidden border-y border-ink-800 bg-ink-900 py-20 [--p:0.5] lg:py-28"
    >
      <div
        className={clsx(
          "mx-auto grid max-w-350 items-start gap-14 px-5 lg:px-10",
          hasImage && "lg:grid-cols-[1.05fr_1fr] lg:gap-20",
        )}
      >
        {PREPARO_IMAGE && (
          <div className="lg:sticky lg:top-28">
            <div
              className="will-change-transform"
              style={{ transform: "translate3d(0, calc((var(--p) - 0.5) * -70px), 0)" }}
            >
              <LivingPhoto
                src={PREPARO_IMAGE.src}
                alt={PREPARO_IMAGE.alt}
                sizes="(max-width: 1024px) 92vw, 48vw"
                className="aspect-4/5 rounded-md"
              />
            </div>
          </div>
        )}

        <div className={clsx(hasImage && "lg:pt-6")}>
          <Reveal className={clsx(!hasImage && "lg:grid lg:grid-cols-2 lg:items-end lg:gap-20")}>
            <div>
              <p className="eyebrow text-brasa-500">Nosso preparo</p>
              <h2 id="preparo-title" className="headline mt-2 text-title">
                Sem atalho
                <br />
                na grelha
              </h2>
            </div>
            <p className={clsx("mt-5 max-w-md text-base leading-relaxed text-ink-300", !hasImage && "lg:mt-0")}>
              Três coisas que a gente não terceiriza. É isso que separa um hambúrguer de grelha de um lanche
              montado no automático.
            </p>
          </Reveal>

          <ol className={clsx("mt-10 border-t border-ink-700", !hasImage && "md:grid md:grid-cols-3 md:gap-x-10")}>
            {steps.map((step, i) => (
              <Reveal
                as="li"
                key={step.title}
                delay={i * 100}
                className={clsx(
                  "grid grid-cols-[3.5rem_1fr] gap-x-4 border-b border-ink-700 py-7",
                  !hasImage && "md:block md:border-b-0 md:pt-8",
                )}
              >
                <span className="headline text-3xl text-brasa-500 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <div className={clsx(!hasImage && "md:mt-3")}>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-400">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
