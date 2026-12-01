"use client";

import { useRef } from "react";
import Image from "next/image";
import { comboPack } from "@/data/menu";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";
import { useScrollVar } from "@/lib/use-scroll-var";
import { Reveal } from "@/components/ui/Reveal";
import { Smoke } from "@/components/ui/Smoke";
import { ArrowRightIcon } from "@/components/ui/icons";

/** Faixa do combo: recorte do combo sobe e gira de leve conforme o scroll. */
export function ComboBand() {
  const { addItem } = useCart();
  const ref = useRef<HTMLElement>(null);
  useScrollVar(ref, { mode: "through" });

  return (
    <section ref={ref} aria-labelledby="combo-title" className="relative isolate overflow-hidden py-20 [--p:0.5] lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(40%_60%_at_72%_50%,color-mix(in_oklab,var(--color-brasa-600)_22%,transparent),transparent_70%)]"
      />
      <Smoke texture="back" duration={30} className="-z-10 opacity-35" style={{ transform: "translate3d(0, calc((var(--p) - 0.5) * -20%), 0)" }} />

      <div className="mx-auto grid max-w-350 items-center gap-10 px-5 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <p className="eyebrow text-brasa-500">Pra matar a fome de vez</p>
          <h2 id="combo-title" className="headline mt-2 text-display">
            {comboPack.name}
          </h2>
          <p className="mt-4 max-w-md text-base text-ink-300">{comboPack.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <span className="text-3xl font-bold text-cream tabular-nums">{formatPrice(comboPack.price)}</span>
            <button
              type="button"
              onClick={() => addItem({ id: comboPack.id, name: comboPack.name, price: comboPack.price })}
              className="group inline-flex items-center gap-3 rounded-sm bg-brasa-500 px-6 py-4 text-base font-semibold text-ink-950 transition-colors hover:bg-brasa-400 active:bg-brasa-600"
            >
              Adicionar à sacola
              <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </Reveal>

        <div
          className="relative mx-auto aspect-square w-full max-w-md will-change-transform lg:max-w-lg"
          style={{
            transform:
              "translate3d(0, calc((var(--p) - 0.5) * -90px), 0) rotate(calc((var(--p) - 0.5) * -8deg))",
          }}
        >
          <Image
            src={comboPack.image}
            alt="Combo: hambúrguer, batata frita e refrigerante"
            fill
            sizes="(max-width: 1024px) 90vw, 40vw"
            className="object-contain drop-shadow-[0_30px_40px_rgb(0_0_0/0.5)]"
          />
        </div>
      </div>
    </section>
  );
}
