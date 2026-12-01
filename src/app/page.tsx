import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { MenuSection } from "@/components/sections/MenuSection";
import { Preparo } from "@/components/sections/Preparo";
import { ComboBand } from "@/components/sections/ComboBand";
import { Reviews } from "@/components/sections/Reviews";
import { CartToast } from "@/components/ui/CartToast";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MenuSection />
        <Preparo />
        <ComboBand />
        <Reviews />
      </main>
      <Footer />
      <CartToast />
    </>
  );
}
