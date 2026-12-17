"""Datos del reel «La segunda puerta» (17-dic): boca de Repuestín cuadro a cuadro y subtítulos palabra por palabra.

public/voz_puerta/narracion.mp3 + toma2.json (tiempos de faster-whisper) -> src/puerta_datos.json
Uso (desde estudio/):  python -I preparar_puerta.py
"""
import json
import subprocess
from pathlib import Path

import numpy as np

AQUI = Path(__file__).resolve().parent
VOZ = AQUI / "public" / "voz_puerta"
SR, FPS, V0 = 24000, 30, 0.35          # V0: segundo en que parte la voz
TEXTO = """En la misma calle hay dos tiendas de repuestos: la de don Luis y la de doña Carmen. Venden lo mismo, al mismo precio.
Pero Carmen tiene una segunda puerta. Don Luis espera a que alguien entre, y su inventario vive en un cuaderno.
A las siete baja la cortina, y se acabó el día. Carmen también cierra a las siete. Pero su segunda puerta sigue abierta:
está en RepuesTop. Son las diez de la noche. En otra ciudad, alguien escribe la patente de su auto, y aparece el repuesto
de Carmen. Lo compra, y a ella le llega el pedido pagado. ¿Buscan algo que no está publicado? Lo encargan, y Carmen les hace
una oferta. En la mañana, ella ya tiene una venta por despachar. Don Luis recién levanta la cortina. ¿Y tu tienda, cuántas
puertas tiene? Abre la segunda en RepuesTop.""".split()

crudo = subprocess.run(["ffmpeg", "-v", "error", "-i", str(VOZ / "narracion.mp3"), "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"],
                       capture_output=True, check=True).stdout
x = np.frombuffer(crudo, dtype=np.int16).astype(float)
paso = SR // FPS
e = np.array([np.sqrt(np.mean(x[i:i + paso] ** 2)) for i in range(0, len(x), paso)])
n = np.clip(e / np.percentile(e, 95), 0, 1)
habla = [0] * round(V0 * FPS) + [0 if v < 0.08 else round(float(v ** 0.6), 2) for v in n]

tiempos = json.loads((VOZ / "toma2.json").read_text(encoding="utf-8"))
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
(AQUI / "src" / "puerta_datos.json").write_text(json.dumps({"habla": habla, "grupos": final}, ensure_ascii=False), encoding="utf-8")
for g in final:
    print(g[0][1], " ".join(p[0] for p in g))
print("voz hasta", len(habla) / FPS)
