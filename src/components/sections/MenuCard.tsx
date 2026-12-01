import Image from "next/image";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import { PlusIcon } from "@/components/ui/icons";

interface MenuCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export function MenuCard({ product, onAdd }: MenuCardProps) {
  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-4/3 overflow-hidden rounded-md bg-ink-850">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
          className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
        />
        {product.tag && (
          <span className="eyebrow absolute top-3 left-3 rounded-xs bg-ink-950/85 px-2.5 py-1.5 text-[0.68rem] text-mostarda backdrop-blur-sm">
            {product.tag}
          </span>
        )}
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-lg font-semibold text-cream">{product.name}</h3>
        <span className="shrink-0 text-lg font-semibold text-cream tabular-nums">{formatPrice(product.price)}</span>
      </div>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-400">{product.description}</p>

      <button
        type="button"
        onClick={() => onAdd(product)}
        aria-label={`Adicionar ${product.name} à sacola`}
        className="mt-5 inline-flex items-center justify-center gap-2 rounded-sm border border-ink-700 px-4 py-3 text-sm font-semibold text-cream transition-colors hover:border-brasa-500 hover:bg-brasa-500 hover:text-ink-950"
      >
        <PlusIcon size={16} />
        Adicionar
      </button>
    </article>
  );
}
