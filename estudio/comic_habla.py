"""Mide cada voz del comic cuadro por cuadro (30 por segundo) para mover la boca de quien habla.

public/comic/voz/*.mp3 -> src/comic/habla.json  ({voz: [apertura 0..1, ...]})
Uso (desde estudio/):  python -I comic_habla.py
"""
import json
import subprocess
from pathlib import Path

import numpy as np

AQUI = Path(__file__).resolve().parent
SR, FPS = 24000, 30

salida = {}
for ruta in sorted((AQUI / "public" / "comic" / "voz").glob("*.mp3")):
    crudo = subprocess.run(["ffmpeg", "-v", "error", "-i", str(ruta), "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"],
                           capture_output=True, check=True).stdout
    x = np.frombuffer(crudo, dtype=np.int16).astype(float)
    paso = SR // FPS
    e = np.array([np.sqrt(np.mean(x[i:i + paso] ** 2)) for i in range(0, len(x), paso)])
    n = np.clip(e / np.percentile(e, 95), 0, 1)
    # silencio = boca cerrada; el resto con raiz para que las silabas suaves tambien se vean
    salida[ruta.stem] = [0 if v < 0.08 else round(float(v ** 0.6), 2) for v in n]

(AQUI / "src" / "comic" / "habla.json").write_text(json.dumps(salida, separators=(",", ":")), encoding="utf-8")
for k, v in salida.items():
    voz = [i for i, a in enumerate(v) if a]
    print(f"{k}: {len(v) / FPS:.2f}s, habla de {voz[0] / FPS:.2f} a {(voz[-1] + 1) / FPS:.2f}")
