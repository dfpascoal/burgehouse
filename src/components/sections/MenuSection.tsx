"use client";

import { useState } from "react";
import clsx from "clsx";
import type { MenuCategory, Product } from "@/types";
import { menu, menuCategories } from "@/data/menu";
import { useCart } from "@/lib/cart-context";
import { Reveal } from "@/components/ui/Reveal";
import { MenuCard } from "./MenuCard";

export function MenuSection() {
  const { addItem } = useCart();
  const [category, setCategory] = useState<MenuCategory | "todos">("todos");

  const items = category === "todos" ? menu : menu.filter((p) => p.category === category);
  const handleAdd = (p: Product) => addItem({ id: p.id, name: p.name, price: p.price });

  return (
    <section id="cardapio" aria-labelledby="cardapio-title" className="scroll-mt-20 pt-12 pb-20 lg:pt-16 lg:pb-28">
      <div className="mx-auto max-w-350 px-5 lg:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-brasa-500">Da grelha para a mesa</p>
            <h2 id="cardapio-title" className="headline mt-2 text-title">
              Cardápio
            </h2>
          </div>
          <p className="text-sm text-ink-400 tabular-nums">
            {items.length} {items.length === 1 ? "hambúrguer" : "hambúrgueres"} · todos com batata da casa
          </p>
        </Reveal>

        <div role="group" aria-label="Filtrar por categoria" className="mt-8 flex gap-2 overflow-x-auto pb-1">
          {menuCategories.map((c) => {
            const isActive = c.id === category;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setCategory(c.id)}
                className={clsx(
                  "shrink-0 rounded-sm border px-4 py-2.5 text-sm font-semibold transition-colors",
                  isActive
                    ? "border-cream bg-cream text-ink-950"
                    : "border-ink-700 text-ink-300 hover:border-ink-600 hover:text-cream",
                )}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product, i) => (
            <Reveal as="li" key={`${category}-${product.id}`} delay={(i % 3) * 90}>
              <MenuCard product={product} onAdd={handleAdd} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
