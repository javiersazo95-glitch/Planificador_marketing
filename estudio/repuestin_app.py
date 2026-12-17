"""Repuestín ORIGINAL de la app (Repuestop_Market/public/planes/repuestin-saluda.webp, solo lectura) con boca que habla.

No se redibuja: se separa la boca y se estira columna por columna desde el borde del bigote.
-> public/repuestin_app/boca_0.png (cerrada) ... boca_5.png (la original, abierta)
Uso (desde estudio/):  python -I repuestin_app.py
"""
from pathlib import Path

import cv2
import numpy as np

ORIGEN = Path(__file__).resolve().parent / "public" / "repuestin_app" / "base_repuestop.png"   # misma imagen de la app con «RepuesTop» en gorra y parche (gorra_repuestin.py)
SAL = Path(__file__).resolve().parent / "public" / "repuestin_app"
im = cv2.imdecode(np.fromfile(str(ORIGEN), np.uint8), cv2.IMREAD_UNCHANGED)
X0, X1, Y0, Y1 = 318, 432, 290, 402           # zona de la boca
zona = im[Y0:Y1, X0:X1, :3].astype(int)
b, g, r = zona[..., 0], zona[..., 1], zona[..., 2]
oscuro = zona.max(2) < 95
rosado = (r > 150) & (g < 150) & (b < 160)
m = ((oscuro | rosado) * 255).astype(np.uint8)
m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
n, lab, st, _ = cv2.connectedComponentsWithStats(m)
m = ((lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])) * 255).astype(np.uint8)
cv2.imwrite("out/puerta/mascara_boca.png", m)
K = 3                                          # se trabaja al triple para que los bordes queden suaves
alto, ancho = im.shape[:2]
G = cv2.resize(im, None, fx=K, fy=K, interpolation=cv2.INTER_CUBIC)
tot = np.zeros((alto, ancho), np.uint8)
tot[Y0:Y1, X0:X1] = m
tot = (cv2.GaussianBlur(cv2.resize(tot, None, fx=K, fy=K, interpolation=cv2.INTER_LINEAR), (0, 0), 2) > 110).astype(np.uint8)
cols = []
for x in np.where(tot.any(0))[0]:
    ys = np.where(tot[:, x])[0]
    if ys[-1] - ys[0] >= 12 * K:               # solo la boca; el contorno del bigote no se toca
        cols.append((x, ys[0], ys[-1]))
xs = np.array([c[0] for c in cols]); arr = np.array([c[1] for c in cols], float); aba = np.array([c[2] for c in cols], float)
borde = 5 * K
TINTA = (24, 16, 14)
piel = [int(v) for v in im[int(aba.max() / K) + 8, int(xs.mean() / K), :3]]
SAL.mkdir(parents=True, exist_ok=True)
for k in range(6):
    f = 0.1 + 0.9 * k / 5
    s = G.copy()
    if k < 5:
        for x, a, b in zip(xs, arr.astype(int), aba.astype(int)):
            s[a + 2 * K:b + borde, x, :3] = piel
        fin = []
        for x, a, b in zip(xs, arr.astype(int), aba.astype(int)):
            n2 = max(2 * K, int(round((b - a) * f)))
            s[a:a + n2, x, :3] = cv2.resize(G[a:b + 1, x:x + 1, :3], (1, n2), interpolation=cv2.INTER_AREA).reshape(n2, 3)
            fin.append((int(x), a + n2))
        fin = np.array(fin, float)
        fin[:, 1] = np.convolve(np.pad(fin[:, 1], 10, mode="edge"), np.ones(21) / 21, "valid")
        linea = fin.astype(np.int32).reshape(-1, 1, 2)
        capa = s[..., :3].copy()
        cv2.polylines(capa, [linea], False, TINTA, int(3.4 * K), cv2.LINE_AA)
        s[..., :3] = capa
    sal = cv2.resize(s, (ancho, alto), interpolation=cv2.INTER_AREA) if k < 5 else im
    cv2.imencode(".png", sal)[1].tofile(str(SAL / f"boca_{k}.png"))
v = [cv2.resize(cv2.imdecode(np.fromfile(str(SAL / f"boca_{k}.png"), np.uint8), -1)[150:480, 180:560, :3], None, fx=1.2, fy=1.2) for k in range(6)]
cv2.imwrite("out/puerta/bocas.png", np.vstack([np.hstack(v[:3]), np.hstack(v[3:])]))
