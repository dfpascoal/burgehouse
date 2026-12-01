"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { getProduct, heroFeatures } from "@/data/menu";
import { ASSEMBLE_VIDEOS } from "@/data/videos";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";
import { AlphaVideo, type AlphaVideoHandle } from "@/components/ui/AlphaVideo";
import { Embers, type Ember } from "@/components/ui/Embers";
import { Smoke } from "@/components/ui/Smoke";
import { ArrowRightIcon, PlayIcon } from "@/components/ui/icons";

/** Tempo parado no hambúrguer montado antes de trocar sozinho para o próximo. */
const HOLD_MS = 4500;
/** Parte do scroll do hero (0–1) usada para desmontar o hambúrguer. O resto é a saída. */
const SCRUB_END = 0.72;
/** Suavização do scrub (0–1): menor = mais "câmera lenta"/inércia. */
const SCRUB_EASE = 0.12;

/** Faíscas subindo do pé do hero, espalhadas pela largura. */
const HERO_EMBERS: Ember[] = [
  [8, 92, 2, 6.5, 0, 30, 420],
  [15, 86, 3, 7.8, -2.1, -20, 520],
  [22, 95, 2, 5.6, -4.3, 18, 380],
  [31, 90, 2, 8.4, -1.2, -34, 600],
  [38, 97, 3, 6.9, -5.5, 12, 460],
  [44, 88, 2, 7.2, -3.0, 26, 540],
  [52, 94, 2, 5.9, -0.7, -16, 400],
  [58, 85, 3, 8.8, -6.2, 22, 640],
  [64, 93, 2, 6.2, -2.8, -28, 450],
  [71, 89, 2, 7.5, -4.9, 16, 560],
  [77, 96, 3, 6.6, -1.6, -12, 420],
  [84, 87, 2, 8.1, -3.7, 30, 610],
  [91, 93, 2, 5.8, -5.0, -22, 390],
  [27, 99, 2, 9.2, -7.1, 10, 700],
  [67, 99, 2, 9.6, -8.0, -10, 720],
  [48, 100, 3, 7.0, -6.6, 6, 520],
];

/**
 * Hero com scrollytelling: a seção é mais alta que a tela e o conteúdo fica preso (sticky).
 * - Ao abrir, o hambúrguer se monta sozinho.
 * - Rolando para baixo, ele se DESMONTA em câmera lenta (o scroll controla o vídeo);
 *   rolando para cima, se monta de novo. Parou de rolar, o quadro congela.
 * - `--s` (0–1) = progresso do scroll no hero, usado pelas outras camadas
 *   (fumaça, marca gigante, textos) via calc() — sem re-render.
 */
export function Hero() {
  const { addItem } = useCart();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<AlphaVideoHandle>(null);
  const scrubbingRef = useRef(false);
  const currentRef = useRef(1);
  const targetRef = useRef(1);

  const [active, setActive] = useState(0);
  const [playToken, setPlayToken] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [ended, setEnded] = useState(false);
  const [scrubbing, setScrubbing] = useState(false);

  const feature = heroFeatures[active];
  const product = getProduct(feature.productId);
  const video = ASSEMBLE_VIDEOS[feature.video];

  // Scroll → variável --s + controle do vídeo (com inércia para dar o efeito de câmera lenta).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const step = () => {
      const diff = targetRef.current - currentRef.current;
      const done = Math.abs(diff) < 0.0015;
      currentRef.current = done ? targetRef.current : currentRef.current + diff * SCRUB_EASE;
      videoRef.current?.seek(currentRef.current);
      raf = done ? 0 : requestAnimationFrame(step);
    };

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      const s = range > 0 ? Math.min(1, Math.max(0, -rect.top / range)) : 0;
      if (reduced) return;
      el.style.setProperty("--s", s.toFixed(4));

      if (!scrubbingRef.current) {
        if (s < 0.004) return;
        // Primeiro scroll: o scroll assume o vídeo a partir de onde ele está.
        scrubbingRef.current = true;
        currentRef.current = videoRef.current?.fraction() ?? 1;
        setScrubbing(true);
        setAutoAdvance(false);
        setEnded(false);
      }
      targetRef.current = 1 - Math.min(1, s / SCRUB_END);
      if (!raf) raf = requestAnimationFrame(step);
    };

    const first = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Trocou de hambúrguer com o scroll no controle: mostra o novo no mesmo ponto.
  useEffect(() => {
    if (scrubbingRef.current) videoRef.current?.seek(currentRef.current);
  }, [active]);

  // Depois de montar, espera um pouco e passa para o próximo (até o usuário interagir).
  useEffect(() => {
    if (!ended || !autoAdvance) return;
    const timer = setTimeout(() => {
      setEnded(false);
      setActive((i) => (i + 1) % heroFeatures.length);
    }, HOLD_MS);
    return () => clearTimeout(timer);
  }, [ended, autoAdvance]);

  function select(index: number) {
    setAutoAdvance(false);
    setEnded(false);
    if (index === active) replay();
    else setActive(index);
  }

  /** "Ver montar": toca a montagem inteira em velocidade normal (o próximo scroll retoma o controle). */
  function replay() {
    scrubbingRef.current = false;
    setScrubbing(false);
    setAutoAdvance(false);
    setEnded(false);
    setPlayToken((t) => t + 1);
  }

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative h-[220svh] bg-ink-950 [--s:0] motion-reduce:h-auto lg:h-[240svh]"
    >
      <h1 id="hero-title" className="sr-only">
        Burger House — hambúrguer de grelha, feito na hora
      </h1>

      <div className="sticky top-0 isolate h-svh overflow-hidden motion-reduce:relative motion-reduce:h-auto motion-reduce:min-h-svh">
        {/* Luz de brasa atrás do hambúrguer (pulsa devagar e cresce com o scroll) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 animate-[glow-pulse_5s_ease-in-out_infinite_alternate] bg-[radial-gradient(55%_45%_at_50%_42%,color-mix(in_oklab,var(--color-brasa-600)_32%,transparent),transparent_70%)] lg:bg-[radial-gradient(40%_50%_at_50%_45%,color-mix(in_oklab,var(--color-brasa-600)_30%,transparent),transparent_70%)]"
          style={{ scale: "calc(1 + var(--s) * 0.35)" }}
        />

        {/* Fumaça: três camadas em velocidades e direções diferentes */}
        <Smoke
          texture="back"
          motion="drift"
          duration={22}
          className="-z-10"
          style={{
            transform: "translate3d(0, calc(var(--s) * -16%), 0)",
            opacity: "calc(0.75 + var(--s) * 0.25)",
          }}
        />
        <Smoke
          texture="front"
          motion="rise"
          duration={11}
          className="-z-10"
          style={{ transform: "translate3d(0, calc(var(--s) * -24%), 0)", opacity: 0.45 }}
        />

        {/* Marca gigante atrás de tudo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[14%] -z-10 flex select-none flex-col items-center lg:top-[16%]"
        >
          <span
            className="headline text-giant whitespace-nowrap text-cream/[0.07]"
            style={{ transform: "translate3d(calc(var(--s) * -18%), 0, 0)" }}
          >
            Burger
          </span>
          <span
            className="headline text-giant whitespace-nowrap text-cream/[0.07]"
            style={{ transform: "translate3d(calc(var(--s) * 18%), 0, 0)" }}
          >
            House
          </span>
        </div>

        {/* Faíscas de brasa */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <Embers items={HERO_EMBERS} />
        </div>

        <div className="mx-auto grid h-full max-w-350 grid-cols-1 content-end gap-5 px-5 pt-20 pb-8 motion-reduce:min-h-svh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,1fr)] lg:grid-rows-[1fr_auto] lg:content-stretch lg:gap-x-10 lg:px-10 lg:pt-24 lg:pb-12">
          {/* Hambúrguer: monta sozinho ao abrir; depois o scroll controla */}
          <div className="flex flex-col items-center justify-center lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div
              // O quadro do vídeo reserva a metade de cima para os ingredientes caírem; no desktop
              // ele é grande e sobe um pouco, para o lanche montado ficar no centro.
              className="relative w-full max-w-[min(86vw,22rem,44svh)] will-change-transform sm:max-w-[min(28rem,48svh)] lg:mt-[-14svh] lg:max-w-[min(84svh,48rem)]"
              style={{ transform: "scale(calc(1 + var(--s) * 0.1))" }}
            >
              {/* Sombra fixa no "chão" (gradiente, não filtro); some quando o lanche desmonta */}
              <div
                aria-hidden="true"
                className="absolute inset-x-[16%] bottom-[6%] h-[9%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(0_0_0/0.7),transparent)]"
                style={{ opacity: "calc(1 - var(--s) * 1.6)" }}
              />
              <AlphaVideo
                key={feature.video}
                ref={videoRef}
                src={video.src}
                poster={video.poster}
                label={video.label}
                autoPlay={!scrubbing}
                playToken={playToken}
                onEnded={() => setEnded(true)}
                className="relative aspect-square w-full"
              />
            </div>
            {/* Opacidade do scroll num elemento e animação de entrada no outro (senão a animação ganha) */}
            <div className="mt-2 hidden lg:block" style={{ opacity: "calc(1 - var(--s) * 4)" }}>
              <p
                key={`detail-${active}`}
                className="max-w-sm animate-[rise-in_0.7s_var(--ease-out-soft)_both] text-center text-sm text-ink-400"
              >
                {feature.detail}
              </p>
            </div>
          </div>

          {/* Seletor de hambúrguer + tocar montagem */}
          <div className="flex items-center justify-center gap-3 lg:col-start-3 lg:row-start-1 lg:flex-col lg:items-end lg:justify-center">
            <div role="group" aria-label="Escolha o hambúrguer" className="flex gap-3 lg:flex-col">
              {heroFeatures.map((f, i) => {
                const p = getProduct(f.productId);
                const isActive = i === active;
                return (
                  <button
                    key={f.productId}
                    type="button"
                    onClick={() => select(i)}
                    aria-pressed={isActive}
                    aria-label={`Ver a montagem do ${p.name}`}
                    className={clsx(
                      "group relative size-16 overflow-hidden rounded-md border bg-ink-900/70 p-1.5 transition-colors sm:size-18 lg:size-24",
                      isActive ? "border-brasa-500" : "border-ink-700 hover:border-ink-600",
                    )}
                  >
                    <Image
                      src={ASSEMBLE_VIDEOS[f.video].thumb}
                      alt=""
                      width={96}
                      height={96}
                      className="size-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                    {isActive && <span className="absolute inset-x-2 bottom-1 h-0.5 rounded-full bg-brasa-500" />}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={replay}
              className="flex h-16 items-center gap-2 rounded-md border border-ink-700 bg-ink-900/70 px-4 text-sm font-semibold text-cream transition-colors hover:border-brasa-500 sm:h-18 lg:h-auto lg:w-24 lg:flex-col lg:py-3"
            >
              <PlayIcon size={16} className="text-brasa-500" />
              Ver montar
            </button>
          </div>

          {/* Nome, descrição, preço e ação (somem no começo do scroll para o lanche ganhar a cena) */}
          <div
            className="lg:col-start-1 lg:row-start-2 lg:self-end"
            style={{ opacity: "calc(1 - var(--s) * 3)", transform: "translate3d(0, calc(var(--s) * -60px), 0)" }}
          >
            <div key={`info-${active}`} className="animate-[rise-in_0.6s_var(--ease-out-soft)_both]">
              <p className="eyebrow text-brasa-500">
                {product.tag ?? "Da grelha"} · {String(active + 1).padStart(2, "0")}/
                {String(heroFeatures.length).padStart(2, "0")}
              </p>
              <h2 className="headline mt-2 text-display">{product.name}</h2>
              <p className="mt-3 max-w-sm text-base text-ink-300">{product.description}</p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-6">
              <span className="text-3xl font-bold text-cream tabular-nums">{formatPrice(product.price)}</span>
              <button
                type="button"
                onClick={() => addItem({ id: product.id, name: product.name, price: product.price })}
                className="group inline-flex items-center gap-3 rounded-sm bg-brasa-500 px-6 py-4 text-base font-semibold text-ink-950 transition-colors hover:bg-brasa-400 active:bg-brasa-600"
              >
                Adicionar à sacola
                <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Fumaça na frente, leve: passa por cima do lanche e engrossa ao rolar */}
        <Smoke
          texture="front"
          motion="drift-reverse"
          duration={14}
          style={{
            transform: "translate3d(0, calc(var(--s) * -36%), 0)",
            opacity: "calc(0.22 + var(--s) * 0.3)",
          }}
        />

        {/* Dica de scroll (desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-400 motion-reduce:hidden lg:flex"
          style={{ opacity: "calc(1 - var(--s) * 14)" }}
        >
          <span className="eyebrow text-[0.65rem]">Role devagar</span>
          <span className="relative h-9 w-px overflow-hidden bg-ink-700">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_1.8s_var(--ease-out-soft)_infinite] bg-brasa-500" />
          </span>
        </div>
      </div>
    </section>
  );
}
