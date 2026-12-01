"""
Blue-screen keyer com "unmix" de cor.

Para cada pixel:
  spill = B - max(R, G)            (quanto "mais azul" que o normal o pixel é)
  alpha = 1 - (spill - lo) / (bg_spill - lo)   (0 no fundo, 1 no objeto)
  cor   = (C - (1 - alpha) * Key) / alpha      (remove a contribuição do fundo azul)
  despill: B <= max(R, G) + folga             (tira o azul residual nas bordas)

Uso: python keyer.py <pasta_entrada_png> <pasta_saida_png> <hex_cor_chave>
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

src, dst, key_hex = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3]
dst.mkdir(parents=True, exist_ok=True)

key = np.array([int(key_hex[i : i + 2], 16) for i in (0, 2, 4)], dtype=np.float32) / 255.0
bg_spill = key[2] - max(key[0], key[1])
LO = 0.06          # spill abaixo disso = objeto opaco (molhos claros, pão etc.)
HI = bg_spill * 0.82  # spill acima disso = fundo puro
DESPILL_SLACK = 0.02

for f in sorted(src.glob("*.png")):
    c = np.asarray(Image.open(f).convert("RGB"), dtype=np.float32) / 255.0
    r, g, b = c[..., 0], c[..., 1], c[..., 2]
    spill = b - np.maximum(r, g)
    alpha = 1.0 - np.clip((spill - LO) / (HI - LO), 0.0, 1.0)

    # unmix: remove a parcela do fundo azul das bordas semitransparentes
    a = np.maximum(alpha, 1e-3)[..., None]
    fg = (c - (1.0 - a) * key) / a
    fg = np.clip(fg, 0.0, 1.0)

    # despill residual
    mrg = fg[..., 1]  # azul nunca acima do verde: corrige roxo/magenta do desfoque (paleta sem ingredientes roxos)
    fg[..., 2] = np.minimum(fg[..., 2], mrg + DESPILL_SLACK)

    # pixels quase invisíveis viram totalmente transparentes (evita "poeira")
    alpha = np.where(alpha < 0.04, 0.0, alpha)
    # cor dos pixels invisíveis zerada: não aparece e comprime muito melhor
    fg[alpha == 0.0] = 0.0

    out = np.dstack([fg, alpha[..., None]])
    Image.fromarray((out * 255 + 0.5).astype(np.uint8), "RGBA").save(dst / f.name)

print("frames:", len(list(dst.glob("*.png"))))
