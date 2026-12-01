"""
Gera texturas de fumaça (branca, com transparência) para o fundo do hero.
Ruído fractal + distorção de domínio → fios de fumaça; máscara mais densa embaixo.
A distorção é feita numa área maior (com margem) e depois recortada, para não
criar faixas nem emendas nas bordas.

Uso: python scripts/make-smoke.py public/images/fx
Requer: numpy, pillow
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

out_dir = Path(sys.argv[1] if len(sys.argv) > 1 else "public/images/fx")
out_dir.mkdir(parents=True, exist_ok=True)

W, H = 1920, 1080   # tamanho final
PAD = 320           # margem extra (> metade do deslocamento máximo da distorção)
WW, HH = W + 2 * PAD, H + 2 * PAD


def fbm(rng: np.random.Generator, octaves: int = 7, base: int = 3) -> np.ndarray:
    """Ruído fractal: soma de grades aleatórias ampliadas (bicúbico) em várias escalas."""
    acc = np.zeros((HH, WW), np.float32)
    amp, total = 1.0, 0.0
    for o in range(octaves):
        gw = base * 2**o + 1
        gh = max(2, int(base * 2**o * HH / WW) + 1)
        grid = (rng.random((gh, gw)) * 255).astype(np.uint8)
        layer = np.asarray(Image.fromarray(grid).resize((WW, HH), Image.BICUBIC), np.float32) / 255.0
        acc += layer * amp
        total += amp
        amp *= 0.55
    return acc / total


def warp(field: np.ndarray, dx: np.ndarray, dy: np.ndarray, k: float) -> np.ndarray:
    yy, xx = np.mgrid[0:HH, 0:WW]
    x = np.clip((xx + (dx - 0.5) * k).astype(np.int32), 0, WW - 1)
    y = np.clip((yy + (dy - 0.5) * k).astype(np.int32), 0, HH - 1)
    return field[y, x]


def smoke(seed: int, density_bias: float, out_name: str) -> None:
    rng = np.random.default_rng(seed)
    base = fbm(rng)
    n = warp(base, fbm(rng, 5, 2), fbm(rng, 5, 2), k=420.0)  # fios/redemoinhos
    n = warp(n, fbm(rng, 4, 2), fbm(rng, 4, 2), k=160.0)
    n = n[PAD : PAD + H, PAD : PAD + W]                       # recorta o centro

    d = np.clip((n - 0.42) / 0.40, 0, 1) ** 1.6               # só as partes densas viram fumaça

    # mais fumaça embaixo, sumindo para cima; bordas laterais suaves
    yy = np.linspace(0, 1, H)[:, None]
    xx = np.linspace(-1, 1, W)[None, :]
    vertical = np.clip((yy - 0.05) / 0.95, 0, 1) ** 0.9 * (1 - density_bias) + density_bias
    lateral = 1 - 0.35 * np.abs(xx) ** 2
    d = d * vertical * lateral

    alpha = (np.clip(d * 0.85, 0, 1) * 255).astype(np.uint8)
    rgb = np.dstack([np.full((H, W), c, np.uint8) for c in (236, 228, 218)])  # cinza quente
    img = Image.fromarray(np.dstack([rgb, alpha]), "RGBA").filter(ImageFilter.GaussianBlur(6))
    img.save(out_dir / out_name, quality=80, method=6)
    print(out_name, img.size)


smoke(7, 0.15, "smoke-back.webp")
smoke(21, 0.05, "smoke-front.webp")
