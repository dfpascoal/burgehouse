"use client";

import { useState } from "react";
import clsx from "clsx";
import { ASSEMBLE_VIDEOS, type AssembleVideoName } from "@/data/videos";
import { AlphaVideo } from "./AlphaVideo";
import { ReplayIcon } from "./icons";

interface BurgerAssembleVideoProps {
  video?: AssembleVideoName;
  className?: string;
  showReplay?: boolean;
}

/** Vídeo de montagem avulso (com botão de repetir). No hero, use AlphaVideo direto. */
export function BurgerAssembleVideo({ video = "classic", className, showReplay = false }: BurgerAssembleVideoProps) {
  const [token, setToken] = useState(0);
  const v = ASSEMBLE_VIDEOS[video];

  return (
    <div className={clsx("flex flex-col items-center gap-5", className)}>
      <AlphaVideo src={v.src} poster={v.poster} label={v.label} playToken={token} className="aspect-square w-full" />
      {showReplay && (
        <button
          type="button"
          onClick={() => setToken((t) => t + 1)}
          className="inline-flex items-center gap-2 rounded-sm border border-ink-600 px-4 py-2.5 text-sm font-semibold text-cream transition-colors hover:border-brasa-500"
        >
          <ReplayIcon />
          Montar de novo
        </button>
      )}
    </div>
  );
}
