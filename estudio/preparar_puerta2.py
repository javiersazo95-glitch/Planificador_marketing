"""Narración y datos del reel «La segunda puerta» v2 (voz chilena, 17-dic).

Une la toma nueva (R1), la prueba aprobada (A1) y la última frase de la primera grabación (cierra bien el tono).
-> public/voz_puerta2/narracion.wav, src/puerta2_datos.json (boca y subtítulos)
Uso (desde estudio/):  python -I preparar_puerta2.py
"""
import json
import subprocess
import wave
from pathlib import Path

import numpy as np

AQUI = Path(__file__).resolve().parent
V = AQUI / "public"
SR, FPS, V0 = 48000, 30, 0.35
R, A, C = V / "voz_puerta2/R1", V / "voz_prueba/A1", V / "voz_puerta/toma2"
TX_R = """En la misma calle hay dos tiendas de repuestos: la de don Luis y la de doña Carmen. Venden lo mismo, al mismo precio.
Pero Carmen tiene una segunda puerta. Don Luis espera a que alguien entre, con su inventario en un cuaderno. A las siete baja
la cortina, y se acabó el día. Carmen también cierra. Alguien escribe su patente, y aparece el repuesto de Carmen. Lo compra,
y le llega el pedido pagado. ¿Buscan algo que no está publicado? Lo encargan, y Carmen les hace una oferta. En la mañana, ya
tiene una venta por despachar. Don Luis recién levanta la cortina. ¿Y tu tienda, cuántas puertas tiene? Abre la segunda en RepuesTop.""".split()
TX_A = "Son las diez de la noche, y la segunda puerta de Carmen sigue abierta: está en RepuesTop. Ahí la pueden encontrar clientes nuevos de todo Chile, de Arica a Punta Arenas.".split()
TX_C = "Abre la segunda en RepuesTop.".split()


def audio(p):
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"{p}.mp3", "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout, np.int16).astype(float)
    voz = np.abs(x) > 600
    return x / np.sqrt(np.mean(x[voz] ** 2)) * 4600          # las tres tomas al mismo volumen


def tiempos(p, n=None):
    t = json.loads(Path(f"{p}.json").read_text(encoding="utf-8"))
    return t if n is None else t[n:]


def hueco(x, a, b):
    """segundo más silencioso entre a y b"""
    k = int(0.04 * SR); e = np.convolve(x ** 2, np.ones(k), "same")
    return a + np.argmin(e[int(a * SR):int(b * SR)]) / SR


xr, xa, xc = audio(R), audio(A), audio(C)
tr, ta, tc = tiempos(R), tiempos(A), tiempos(C)[-5:]
assert len(tr) == len(TX_R), (len(tr), len(TX_R))
assert len(ta) == len(TX_A) and len(tc) == len(TX_C)
iA, iB = TX_R.index("Alguien"), TX_R.index("Abre")
c1 = hueco(xr, tr[iA][1] - 0.45, tr[iA][1] + 0.02)
c2 = hueco(xr, tr[iB][1] - 0.3, tr[iB][1] + 0.02)
ah = TX_A.index("Ahí"); c3 = hueco(xa, ta[ah][1] - 0.4, ta[ah][1] + 0.02)
c4 = hueco(xc, tc[0][1] - 0.35, tc[0][1] + 0.05)
fin_r = len(xr) / SR
piezas = [  # (audio, desde, hasta, pausa después, palabras, tiempos)
    (xr, 0, c1, 0.45, TX_R[:iA], tr[:iA]),
    (xa, 0, c3, 2.75, TX_A[:ah], ta[:ah]),                    # pausa: se lucen las vistas de RepuesTop
    (xa, c3, len(xa) / SR, 0.35, TX_A[ah:], ta[ah:]),
    (xr, c1, c2, 0.25, TX_R[iA:iB], tr[iA:iB]),
    (xc, c4, len(xc) / SR, 0.1, TX_C, tc),
]
sal, pal, t = [], [], V0
for x, a, b, pausa, txt, tt in piezas:
    seg = x[int(a * SR):int(b * SR)].copy()
    f = int(0.012 * SR); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
    pal += [[p, round(q[1] - a + t, 2), round(q[2] - a + t, 2)] for p, q in zip(txt, tt)]
    sal += [seg, np.zeros(int(pausa * SR))]
    t += len(seg) / SR + pausa
nar = np.clip(np.concatenate([np.zeros(int(V0 * SR))] + sal), -32000, 32000)
with wave.open(str(V / "voz_puerta2/narracion.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(nar.astype("<i2").tobytes())
paso = SR // FPS
e = np.array([np.sqrt(np.mean(nar[i:i + paso] ** 2)) for i in range(0, len(nar) - paso, paso)])
n = np.clip(e / np.percentile(e[e > 100], 93), 0, 1)
habla = [0 if v < 0.08 else round(float(v ** 0.6), 2) for v in n]
grupos, g = [], []
for p in pal:
    g.append(p)
    if p[0][-1] in ".,:?" or sum(len(q[0]) + 1 for q in g) >= 17:
        grupos.append(g); g = []
final = []
for g in grupos:
    if final and len(g) == 1 and final[-1][-1][0][-1] not in ".?:" and sum(len(q[0]) + 1 for q in final[-1] + g) <= 30:
        final[-1] += g
    else:
        final.append(g)
(AQUI / "src/puerta2_datos.json").write_text(json.dumps({"habla": habla, "grupos": final}, ensure_ascii=False), encoding="utf-8")
for g in final:
    print(g[0][1], " ".join(p[0] for p in g))
print("total", round(len(nar) / SR, 2))
