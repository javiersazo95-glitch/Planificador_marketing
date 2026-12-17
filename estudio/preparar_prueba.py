"""PRUEBA de voz chilena del reel «La segunda puerta» (17-dic): boca de Repuestín cuadro a cuadro y subtítulos palabra por palabra.

public/voz_puerta/narracion.mp3 + A1.json (tiempos de faster-whisper) -> src/prueba_datos.json
Uso (desde estudio/):  python -I preparar_puerta.py
"""
import json
import subprocess
from pathlib import Path

import numpy as np

AQUI = Path(__file__).resolve().parent
VOZ = AQUI / "public" / "voz_prueba"
SR, FPS, V0 = 24000, 30, 0.3          # V0: segundo en que parte la voz
TEXTO = """Son las diez de la noche, y la segunda puerta de Carmen sigue abierta: está en RepuesTop. Ahí la pueden encontrar clientes nuevos de todo Chile, de Arica a Punta Arenas.""".split()

crudo = subprocess.run(["ffmpeg", "-v", "error", "-i", str(VOZ / "A1.mp3"), "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"],
                       capture_output=True, check=True).stdout
x = np.frombuffer(crudo, dtype=np.int16).astype(float)
paso = SR // FPS
e = np.array([np.sqrt(np.mean(x[i:i + paso] ** 2)) for i in range(0, len(x), paso)])
n = np.clip(e / np.percentile(e, 95), 0, 1)
habla = [0] * round(V0 * FPS) + [0 if v < 0.08 else round(float(v ** 0.6), 2) for v in n]

tiempos = json.loads((VOZ / "A1.json").read_text(encoding="utf-8"))
assert len(tiempos) == len(TEXTO), (len(tiempos), len(TEXTO))
pal = [[p, round(t[1] + V0, 2), round(t[2] + V0, 2)] for p, t in zip(TEXTO, tiempos)]
grupos, g = [], []
for p in pal:
    g.append(p)
    largo = sum(len(q[0]) + 1 for q in g)
    if p[0][-1] in ".,:?" or largo >= 17:
        grupos.append(g)
        g = []
if g:
    grupos.append(g)
# una palabra corta sola se une al grupo anterior
final = []
for g in grupos:
    if final and len(g) == 1 and final[-1][-1][0][-1] not in ".?:" and sum(len(q[0]) + 1 for q in final[-1] + g) <= 30:
        final[-1] += g
    else:
        final.append(g)
(AQUI / "src" / "prueba_datos.json").write_text(json.dumps({"habla": habla, "grupos": final}, ensure_ascii=False), encoding="utf-8")
for g in final:
    print(g[0][1], " ".join(p[0] for p in g))
print("voz hasta", len(habla) / FPS)
