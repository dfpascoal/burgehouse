"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import clsx from "clsx";
import type { Review } from "@/types";
import { CloseIcon, StarIcon } from "@/components/ui/icons";

interface ReviewModalProps {
  onClose: () => void;
  onSubmit: (review: Omit<Review, "id">) => void;
}

const inputClass =
  "w-full rounded-sm border border-ink-700 bg-ink-950 px-3.5 text-base text-cream outline-none placeholder:text-ink-400 focus:border-mostarda";

export function ReviewModal({ onClose, onSubmit }: ReviewModalProps) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [showErrors, setShowErrors] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  // Foco inicial, fechar com Esc e travar o scroll do fundo
  useEffect(() => {
    nameRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  const nameMissing = !name.trim();
  const textMissing = !text.trim();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (nameMissing || textMissing) {
      setShowErrors(true);
      return;
    }
    onSubmit({ name: name.trim(), text: text.trim(), rating });
  }

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 grid place-items-end bg-ink-950/80 backdrop-blur-sm sm:place-items-center sm:p-4">
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-modal-title"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        noValidate
        className="relative flex w-full flex-col gap-5 rounded-t-lg border border-ink-700 bg-ink-900 p-6 sm:max-w-md sm:rounded-lg sm:p-8"
      >
        <div>
          <h2 id="review-modal-title" className="headline text-3xl">
            Como foi o lanche?
          </h2>
          <p className="mt-1 text-sm text-ink-400">Sua avaliação aparece aqui na página.</p>
        </div>
        <button
          type="button"
          aria-label="Fechar"
          onClick={onClose}
          className="absolute top-4 right-4 grid size-10 place-items-center rounded-sm text-ink-400 hover:text-cream"
        >
          <CloseIcon />
        </button>

        <fieldset className="flex gap-1">
          <legend className="sr-only">Nota</legend>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              aria-label={`${n} ${n === 1 ? "estrela" : "estrelas"}`}
              aria-pressed={n === rating}
              onClick={() => setRating(n)}
              className="grid size-11 place-items-center rounded-sm"
            >
              <StarIcon size={28} className={n <= rating ? "text-mostarda" : "text-ink-600"} />
            </button>
          ))}
        </fieldset>

        <div>
          <label htmlFor="review-name" className="text-sm font-medium text-ink-300">
            Seu nome
          </label>
          <input
            id="review-name"
            ref={nameRef}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={showErrors && nameMissing}
            aria-describedby={showErrors && nameMissing ? "review-name-error" : undefined}
            className={clsx("mt-1.5 h-12", inputClass, showErrors && nameMissing && "border-error")}
          />
          {showErrors && nameMissing && (
            <p id="review-name-error" className="mt-1.5 text-sm text-error">
              Conta pra gente seu nome.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="review-text" className="text-sm font-medium text-ink-300">
            O que achou?
          </label>
          <textarea
            id="review-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            aria-invalid={showErrors && textMissing}
            aria-describedby={showErrors && textMissing ? "review-text-error" : undefined}
            className={clsx("mt-1.5 resize-y py-3", inputClass, showErrors && textMissing && "border-error")}
          />
          {showErrors && textMissing && (
            <p id="review-text-error" className="mt-1.5 text-sm text-error">
              Escreva pelo menos uma frase.
            </p>
          )}
        </div>

        <button
          type="submit"
          className="rounded-sm bg-brasa-500 px-6 py-3.5 text-base font-semibold text-ink-950 transition-colors hover:bg-brasa-400 active:bg-brasa-600"
        >
          Publicar avaliação
        </button>
      </form>
    </div>
  );
}
