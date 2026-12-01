import { formatRating } from "@/lib/format";
import { StarIcon } from "./icons";

interface StarRatingProps {
  rating: number;
  size?: number;
}

/** 5 estrelas com preenchimento parcial (ex: 4,5 → 4 cheias + meia). */
export function StarRating({ rating, size = 14 }: StarRatingProps) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${formatRating(rating)} de 5 estrelas`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span key={i} className="relative block" style={{ width: size, height: size }}>
            <StarIcon size={size} className="absolute inset-0 text-ink-600" />
            <span className="absolute top-0 left-0 overflow-hidden" style={{ width: fill * size, height: size }}>
              <StarIcon size={size} className="text-mostarda" />
            </span>
          </span>
        );
      })}
    </div>
  );
}
