import clsx from "clsx";

/** Logotipo tipográfico: "BURGER" em creme, "HOUSE" em brasa, Archivo condensado. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={clsx("headline block text-[1.65rem] leading-none tracking-tight lg:text-[1.9rem]", className)}>
      <span className="text-cream">Burger</span>
      <span className="text-brasa-500">House</span>
    </span>
  );
}
