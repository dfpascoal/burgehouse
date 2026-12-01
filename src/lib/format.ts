import { siteConfig } from "@/data/site";

const priceFormatter = new Intl.NumberFormat(siteConfig.locale, {
  style: "currency",
  currency: siteConfig.currency,
});

const ratingFormatter = new Intl.NumberFormat(siteConfig.locale, {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

/** 32.9 → "R$ 32,90" */
export function formatPrice(value: number): string {
  return priceFormatter.format(value);
}

/** 4.5 → "4,5" */
export function formatRating(value: number): string {
  return ratingFormatter.format(value);
}

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
