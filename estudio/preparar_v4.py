"""Voces del reel de tiendas v4 «Don Luis y doña Carmen» (17-dic, guion aprobado).

Toma frases de las grabaciones de ElevenLabs (cuenta de Abdiel): Luis = Cristian Cornejo, Carmen = Catalina,
Repuestín = voz base chilena (Vicente) hasta tener la suya. -> public/voz_v4/narracion.wav y src/v4_datos.json
(tiempos de cada escena, subtítulos y boca de cada personaje). Uso (desde estudio/): python -I preparar_v4.py
"""
import json, subprocess, wave
from pathlib import Path
import numpy as np

AQUI = Path(__file__).resolve().parent
V = AQUI / "public/voz_v4"
SR, FPS = 48000, 30


def audio(n):
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(V / f"{n}.mp3"), "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout, np.int16).astype(float)
    return x / np.sqrt(np.mean(x[np.abs(x) > 600] ** 2)) * 4600


def pal(n):
    return json.loads((V / f"{n}.json").read_text(encoding="utf-8"))


def hueco(x, t, antes=0.35, despues=0.05):
    k = int(0.03 * SR); e = np.convolve(x ** 2, np.ones(k), "same")
    a, b = int(max(0, t - antes) * SR), int((t + despues) * SR)
    return (a + np.argmin(e[a:b])) / SR


A = {n: audio(n) for n in ("luis2", "carmen1", "carmen2", "base_rep1")}
P = {n: pal(n) for n in A}
def corte(n, i):          # justo antes de la palabra i (o fin si i es None)
    return len(A[n]) / SR if i is None else hueco(A[n], P[n][i][1])
def idx(n, palabra, desde=0):
    return next(i for i, w in enumerate(P[n]) if i >= desde and w[0].strip("¿¡,.?!").lower() == palabra)

# (escena, quién, toma, palabra inicial, palabra final exclusiva, texto en pantalla, pausa antes)
L, C, R = "luis2", "carmen1", "base_rep1"
FR = [
    ("luis", "luis", L, 0, idx(L, "y"), "Otro día flojo… ¿Cómo hago para vender más?", 0.7),
    ("carmen", "carmen", C, 0, idx(C, "mire"), "¡Don Luis! Vender más es más fácil de lo que cree. Yo vendo por RepuesTop.", 0.45),
    ("ventas", "carmen", C, idx(C, "mire"), idx(C, "suba"), "Mire: además de lo que vendo en el local, me llegan pedidos por internet, de todo Chile.", 0.35),
    ("busqueda", "rep", R, 0, idx(R, "repuestop", idx(R, "ahí")), "Así funciona: el cliente pone la patente de su auto, y RepuesTop le muestra solo los repuestos que le sirven. Si tú los tienes publicados, apareces ahí.", 0.5),
    ("sumo", "luis", L, idx(L, "y"), idx(L, "ahora"), "¿Y cómo me sumo?", 0.55),
    ("sumo", "carmen", C, idx(C, "suba"), idx(C, "y", idx(C, "excel")), "Suba su inventario con su mismo Excel,", 0.3),
    ("sumo", "carmen", "carmen2", idx("carmen2", "y", idx("carmen2", "excel")), None, "y listo.", 0.0),
    ("mes", "luis", L, idx(L, "ahora"), None, "¡Ahora vendo en el local, y también por internet!", 1.15),
    ("final", "rep", R, idx(R, "repuestop", idx(R, "ahí")), None, "RepuesTop está en la web y en la app: descárgala en Google Play. Registra tu tienda en repuestop .cl", 0.6),
]
pista, t, escenas, frases = [], 0.0, {}, []
for esc, quien, n, i0, i1, texto, pausa in FR:
    a = 0.0 if i0 == 0 else corte(n, i0)
    b = corte(n, i1)
    seg = A[n][int(a * SR):int(b * SR)].copy()
    f = int(0.01 * SR); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
    if pausa:
        pista.append(np.zeros(int(pausa * SR))); t += pausa
    escenas.setdefault(esc, round(t - (pausa if esc not in escenas else 0) + (0 if esc != "luis" else pausa), 2))
    ws = [w for w in P[n][i0:(i1 if i1 is not None else len(P[n]))]]
    vis = texto.split()
    assert len(vis) == len(ws), (texto, [w[0] for w in ws])
    frases.append({"quien": quien, "ini": round(t, 2), "fin": round(t + len(seg) / SR, 2), "pal": [[v, round(w[1] - a + t, 2), round(w[2] - a + t, 2)] for v, w in zip(vis, ws)]})
    pista.append(seg); t += len(seg) / SR
pista.append(np.zeros(int(0.5 * SR)))
nar = np.clip(np.concatenate(pista), -32000, 32000)
with wave.open(str(V / "narracion.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(nar.astype("<i2").tobytes())
paso = SR // FPS
e = np.array([np.sqrt(np.mean(nar[i:i + paso] ** 2)) for i in range(0, len(nar) - paso, paso)])
n = np.clip(e / np.percentile(e[e > 100], 93), 0, 1)
boca = [0 if v < 0.08 else round(float(v ** 0.6), 2) for v in n]
habla = {q: [boca[k] if any(fr["quien"] == q and fr["ini"] <= k / FPS < fr["fin"] for fr in frases) else 0 for k in range(len(boca))] for q in ("luis", "carmen", "rep")}
grupos = []
for fr in frases:
    g = []
    for p in fr["pal"]:
        g.append(p)
        if p[0][-1] in ".,:?!…" or sum(len(q[0]) + 1 for q in g) >= 17:
            grupos.append({"quien": fr["quien"], "pal": g}); g = []
    if g:
        grupos.append({"quien": fr["quien"], "pal": g})
total = round(len(nar) / SR, 2)
json.dump({"escenas": escenas, "frases": frases, "grupos": grupos, "habla": habla, "total": total}, open(AQUI / "src/v4_datos.json", "w", encoding="utf-8"), ensure_ascii=False)
print("escenas", escenas, "total", total)
for fr in frases: print(fr["quien"], fr["ini"], fr["fin"], " ".join(p[0] for p in fr["pal"]))
