"use client";

import { useCallback, useState } from "react";
import type { Review } from "@/types";
import { reviews as initialReviews } from "@/data/reviews";
import { formatRating } from "@/lib/format";
import { Reveal } from "@/components/ui/Reveal";
import { StarRating } from "@/components/ui/StarRating";
import { ReviewModal } from "./ReviewModal";

export function Reviews() {
  // Avaliações novas ficam só em memória por enquanto (sem backend).
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [modalOpen, setModalOpen] = useState(false);
  const closeModal = useCallback(() => setModalOpen(false), []);

  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  function addReview(review: Omit<Review, "id">) {
    setReviews((prev) => [{ ...review, id: `u-${Date.now()}` }, ...prev]);
    setModalOpen(false);
  }

  return (
    <section id="avaliacoes" aria-labelledby="avaliacoes-title" className="scroll-mt-20 border-t border-ink-800 py-20 lg:py-28">
      <div className="mx-auto max-w-350 px-5 lg:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow text-brasa-500">Quem já comeu</p>
            <h2 id="avaliacoes-title" className="headline mt-2 text-title">
              Avaliações
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="headline text-5xl text-cream tabular-nums">{formatRating(average)}</span>
              <div className="text-sm text-ink-400">
                <StarRating rating={average} />
                <span className="mt-1 block">
                  média de {reviews.length} {reviews.length === 1 ? "avaliação" : "avaliações"}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="rounded-sm border border-ink-700 px-4 py-2.5 text-sm font-semibold text-cream transition-colors hover:border-brasa-500"
            >
              Deixar avaliação
            </button>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-md border border-ink-800 bg-ink-800 md:grid-cols-2">
          {reviews.map((review, i) => (
            <Reveal as="li" key={review.id} delay={(i % 2) * 100} className="flex flex-col bg-ink-950 p-6 sm:p-8">
              <StarRating rating={review.rating} />
              <blockquote className="mt-4 flex-1 text-lg leading-snug text-cream/90">“{review.text}”</blockquote>
              <p className="mt-5 text-sm text-ink-400">
                <span className="font-semibold text-ink-300">{review.name}</span>
                {review.place && <> · {review.place}</>}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>

      {modalOpen && <ReviewModal onClose={closeModal} onSubmit={addReview} />}
    </section>
  );
}
