import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Só vale no `npm run dev`: libera testar pelo celular na mesma rede Wi-Fi
  // (http://192.168.1.x:3000). Sem isso o Next 16 bloqueia o JS de desenvolvimento
  // vindo de outro aparelho e a página fica sem interação/animações.
  allowedDevOrigins: ["192.168.1.116", "192.168.1.*"],
};

export default nextConfig;
