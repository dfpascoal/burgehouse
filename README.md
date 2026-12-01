# Burger House

Site da hamburgueria **Burger House**: hero com hambúrgueres se montando sobre fumaça,
scrollytelling, cardápio filtrável e sacola.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4

## Como rodar

```bash
npm install
npm run dev        # http://localhost:3000   (/animacao mostra as animações isoladas)
```

| Script               | O que faz                      |
| -------------------- | ------------------------------ |
| `npm run dev`        | Servidor de desenvolvimento    |
| `npm run build`      | Build de produção              |
| `npm start`          | Sobe o build de produção       |
| `npm run lint`       | ESLint                         |
| `npm run type-check` | Checagem de tipos (TypeScript) |

## Estrutura

```
├── Burger House landing page built/   # modelo original v1 (referência, não entra no build)
├── Fotos/                             # fotos originais em PNG (referência)
├── Videos/                            # vídeos originais gerados por IA (referência)
├── scripts/
│   ├── chroma-key.py                  # remove fundo azul de vídeos (numpy + pillow)
│   └── make-smoke.py                  # gera as texturas de fumaça do hero
├── public/
│   ├── images/                        # fotos otimizadas (WebP); fx/ = fumaça
│   └── videos/                        # vídeos do site (ver "Vídeos")
└── src/
    ├── app/
    │   ├── globals.css                # design system (tokens @theme do Tailwind)
    │   ├── layout.tsx                 # fonte Archivo, metadata, CartProvider
    │   ├── page.tsx                   # monta a página
    │   └── animacao/page.tsx          # vitrine das animações (não indexada)
    ├── components/
    │   ├── layout/                    # Header, Footer
    │   ├── sections/                  # Hero, MenuSection, MenuCard, Preparo, ComboBand, Reviews, ReviewModal
    │   └── ui/                        # AlphaVideo, Smoke, Reveal, CartToast, Wordmark, StarRating, icons…
    ├── data/                          # conteúdo: site.ts, menu.ts, reviews.ts, videos.ts
    ├── lib/                           # cart-context, use-scroll-var (scrollytelling), format
    └── types/
```

## Design system (v2, escuro)

Definido em `src/app/globals.css`. Substitui a v1 (laranja sobre off-white).

| Token                | Uso                                                 |
| -------------------- | --------------------------------------------------- |
| `ink-950` … `ink-300` | fundos, superfícies, bordas e textos de apoio       |
| `cream`              | títulos e texto principal                           |
| `brasa-500`          | ação primária (com **texto escuro**, contraste 4.9:1) e destaques |
| `mostarda`           | etiquetas e estrelas                                |
| `headline`           | título condensado (Archivo, largura 68%, caixa alta) |
| `eyebrow`            | etiqueta pequena em caixa alta                      |
| `text-giant/display/title` | tamanhos fluidos (`clamp`) para hero e seções |

Regras: cantos discretos (`rounded-sm/md`), nada de pílulas e sombras genéricas;
cores sempre pelos tokens, nunca hex solto nos componentes.

## Scrollytelling

**Hero (montagem controlada pelo scroll):** a seção tem 220–240svh de altura e o conteúdo fica
preso (`sticky`). Ao abrir, o hambúrguer se monta sozinho; depois o scroll controla o vídeo —
rolando para baixo ele desmonta em câmera lenta, para cima remonta, parando congela.
Ajustes em `src/components/sections/Hero.tsx`: `SCRUB_END` (quanto do scroll é usado para
desmontar) e `SCRUB_EASE` (inércia: menor = mais lento/suave). Para o scrub ser suave, os
vídeos de montagem são codificados com **todos os quadros completos** (`-g 1 -bf 0` no ffmpeg).
Fumaça (3 camadas), faíscas (`Embers`) e a marca gigante usam `--s` (0–1).

**Foto viva (Nosso preparo):** `LivingPhoto` anima a foto real no código — zoom lento,
brilho do fogo, fumaça e faíscas. Posições das chamas/faíscas calibradas para a foto atual.

**Demais seções:** `useScrollVar(ref, { mode })` (em `src/lib/use-scroll-var.ts`) escreve o progresso do scroll
(0 → 1) na variável CSS `--p` do elemento. Os filhos usam `calc(var(--p) * …)` em
`transform`/`opacity` — roda na GPU, sem re-render do React. Com "reduzir movimento",
tudo fica parado. `Reveal` faz a entrada suave dos blocos quando aparecem.

## Vídeos

- **Montagem (hero):** `public/videos/burger-assemble*-alpha.mp4` — formato "alpha empacotado":
  imagem colorida em cima, máscara de transparência embaixo. `AlphaVideo` recompõe via WebGL,
  então a transparência funciona em **todos** os navegadores, inclusive Safari/iPhone.
  `*-poster.webp` = último quadro (fallback); `*-thumb.webp` = miniatura do seletor.
- **Salão:** `public/videos/burger-hero.*` — loop usado em "Nosso preparo".

Como criar um novo vídeo de montagem:
1. Foto do hambúrguer com fundo transparente → sobre azul `#0047BB` (quadro final) + quadro inicial só azul.
2. Gerar no Monid com Kling (`first_frame` + `last_frame`; no Kling 2.6 exige 1080p, no 3.0 funciona em 720p).
3. Remover o fundo e empacotar:
   ```bash
   ffmpeg -i video.mp4 -pix_fmt rgb24 frames/f%04d.png
   python scripts/chroma-key.py frames saida 0043B6          # cor do fundo medida no vídeo
   ffmpeg -framerate 24 -i saida/f%04d.png -filter_complex \
     "[0:v]format=rgba,split[a][b];[a]format=rgb24[c];[b]alphaextract,format=rgb24[m];[c][m]vstack,format=yuv420p" \
     -c:v libx264 -crf 23 -g 1 -bf 0 -movflags +faststart -an public/videos/NOME-alpha.mp4
   ```
4. Registrar em `src/data/videos.ts` e, se for para o hero, em `heroFeatures` (`src/data/menu.ts`).

## Tarefas comuns

- **Preços, lanches e categorias:** `src/data/menu.ts`.
- **Endereço, horários, WhatsApp e Instagram:** `src/data/site.ts` — **os atuais são exemplos**.
- **Avaliações:** `src/data/reviews.ts` — **de exemplo**; troque por avaliações reais.

## Ainda não implementado (só front-end)

- A sacola soma os itens e mostra o total, mas ainda não abre painel nem finaliza pedido.
- Avaliações novas e a sacola ficam **em memória** e somem ao recarregar.
