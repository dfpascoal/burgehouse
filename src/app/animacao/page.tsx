import type { Metadata } from "next";
import Link from "next/link";
import { AnimatedBurger } from "@/components/ui/AnimatedBurger";
import { BurgerVideo } from "@/components/ui/BurgerVideo";
import { BurgerAssembleVideo } from "@/components/ui/BurgerAssembleVideo";

export const metadata: Metadata = {
  title: "Animações — Burger House",
  robots: { index: false },
};

function Title({ children }: { children: React.ReactNode }) {
  return <h2 className="headline text-4xl">{children}</h2>;
}

/** Página de visualização das animações (não aparece no menu do site). */
export default function AnimacaoPage() {
  return (
    <main className="mx-auto flex max-w-350 flex-col items-center gap-20 px-5 py-14 text-center">
      <h1 className="sr-only">Animações da Burger House</h1>

      <section className="flex w-full flex-col items-center gap-8">
        <Title>Montagem (vídeos com transparência)</Title>
        <div className="grid w-full gap-10 md:grid-cols-2">
          <div className="flex flex-col items-center gap-3">
            <h3 className="text-sm font-semibold text-ink-400">Bacon & Cheddar</h3>
            <BurgerAssembleVideo video="bacon" showReplay className="w-full max-w-120" />
          </div>
          <div className="flex flex-col items-center gap-3">
            <h3 className="text-sm font-semibold text-ink-400">Clássico da Casa</h3>
            <BurgerAssembleVideo video="classic" showReplay className="w-full max-w-120" />
          </div>
        </div>
      </section>

      <section className="flex w-full flex-col items-center gap-8">
        <Title>Vídeo do salão</Title>
        <div className="aspect-square w-full max-w-130 overflow-hidden rounded-md bg-ink-850">
          <BurgerVideo />
        </div>
      </section>

      <section className="flex w-full flex-col items-center gap-8">
        <Title>Ilustração animada</Title>
        <AnimatedBurger showReplay className="w-full max-w-90" />
      </section>

      <Link href="/" className="text-sm font-semibold text-brasa-500 hover:text-brasa-400">
        ← Voltar para o site
      </Link>
    </main>
  );
}
