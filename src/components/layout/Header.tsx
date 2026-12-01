"use client";

import { useEffect, useRef } from "react";
import { navLinks } from "@/data/site";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";
import { BagIcon } from "@/components/ui/icons";
import { Wordmark } from "@/components/ui/Wordmark";

export function Header() {
  const { count, total } = useCart();
  const ref = useRef<HTMLElement>(null);

  // Transparente sobre o hero; ganha fundo ao rolar (atributo direto no DOM, sem re-render).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      if (window.scrollY > 24) el.dataset.scrolled = "";
      else delete el.dataset.scrolled;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      ref={ref}
      className="fixed inset-x-0 top-0 z-40 border-b border-transparent transition-colors duration-300 data-scrolled:border-ink-800 data-scrolled:bg-ink-950/85 data-scrolled:backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-350 items-center justify-between gap-6 px-5 lg:h-20 lg:px-10">
        <a href="#inicio" aria-label="Burger House — início" className="shrink-0">
          <Wordmark />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-ink-300 transition-colors hover:text-cream">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a href="#cardapio" className="text-sm font-medium text-ink-300 hover:text-cream md:hidden">
            Cardápio
          </a>
          <button
            type="button"
            aria-label={`Sacola: ${count} ${count === 1 ? "item" : "itens"}, ${formatPrice(total)}`}
            className="flex items-center gap-3 rounded-sm border border-ink-700 bg-ink-950/40 py-2 pr-3.5 pl-3 text-left transition-colors hover:border-ink-600"
          >
            <span className="relative text-brasa-500">
              <BagIcon size={20} />
              {count > 0 && (
                <span className="absolute -top-1.5 -right-2 grid h-4 min-w-4 place-items-center rounded-xs bg-brasa-500 px-1 text-[10px] font-bold text-ink-950 tabular-nums">
                  {count}
                </span>
              )}
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="text-xs font-semibold text-cream">{count === 0 ? "Sacola vazia" : "Sua sacola"}</span>
              <span className="text-xs text-ink-400 tabular-nums">{formatPrice(total)}</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
