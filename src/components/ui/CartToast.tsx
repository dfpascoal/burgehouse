"use client";

import { useEffect } from "react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";
import { CheckIcon } from "./icons";

/** Aviso discreto "… na sacola" depois de adicionar um item. Some sozinho em 2,8s. */
export function CartToast() {
  const { notice, total, dismissNotice } = useCart();

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(dismissNotice, 2800);
    return () => clearTimeout(timer);
  }, [notice, dismissNotice]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex justify-center px-4"
    >
      {notice && (
        <p
          key={notice.key}
          className="flex animate-[rise-in_0.35s_var(--ease-out-soft)_both] items-center gap-3 rounded-sm bg-cream py-3 pr-4 pl-3 text-sm font-medium text-ink-950 shadow-[0_12px_40px_-8px_rgb(0_0_0/0.6)]"
        >
          <span className="grid size-6 place-items-center rounded-xs bg-brasa-500 text-ink-950">
            <CheckIcon size={14} />
          </span>
          <span>
            <strong className="font-semibold">{notice.name}</strong> na sacola
            <span className="text-ink-600"> · {formatPrice(total)}</span>
          </span>
        </p>
      )}
    </div>
  );
}
