"""Sonidos del gancho del reel de tiendas: mosca que cruza de un parlante a otro y caja registradora.

Todo hecho con código (sin grabaciones de terceros). El paneo de la mosca sigue su posición en pantalla
(misma curva que moscaXY de src/reel_tiendas.jsx).
-> public/sfx_tiendas/gancho.wav        Uso (desde estudio/):  python -I sonido_gancho_tiendas.py
"""
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, sosfilt

SALIDA = Path(__file__).resolve().parent / "public" / "sfx_tiendas" / "gancho.wav"
SR, DUR, FPS = 48000, 3.4, 30
VENDE = 1.6                         # = T_ESC.vende
N = int(DUR * SR)
T = np.arange(N) / SR
RNG = np.random.default_rng(11)


def mosca_x(f):
    huye = max(0.0, f - VENDE * FPS)
    return 190 + f * 8 + np.sin(f / 5) * 120 + huye * 34


def paneo(mono, pan):
    ang = (np.clip(pan, -0.95, 0.95) + 1) * np.pi / 4
    return np.stack([mono * np.cos(ang), mono * np.sin(ang)], axis=1)


# 1) zumbido: diente de sierra con la altura que tiembla; sube cuando la mosca escapa
frec = 205 + 22 * np.sin(2 * np.pi * 6.5 * T) + 14 * np.sin(2 * np.pi * 13.3 * T + 1) + 70 * np.clip((T - VENDE) / 0.5, 0, 1)
fase = np.cumsum(frec) / SR
zumbido = 2 * (fase % 1) - 1
zumbido = sosfilt(butter(2, [170, 2600], btype="band", fs=SR, output="sos"), zumbido)
zumbido *= 0.8 + 0.2 * np.sin(2 * np.pi * 9 * T)
# más fuerte cuando pasa cerca de la cara; se apaga al irse
fuerza = np.interp(T, [0, 0.08, 0.6, 1.1, VENDE, VENDE + 0.35, VENDE + 0.75, DUR], [0, 0.8, 0.55, 1.0, 0.7, 0.5, 0, 0])
zumbido *= fuerza / np.abs(zumbido).max() * 0.52
cuadros = T[::480] * FPS
pan = np.interp(T, T[::480], [(mosca_x(f) - 540) / 380 for f in cuadros])
pista = paneo(zumbido, pan)

# 2) caja registradora cuando la flecha llega arriba: mecanismo + campanilla
caja = np.zeros(N)
t0 = VENDE + 0.72
for k, d in enumerate((0.0, 0.05, 0.11)):
    n = int(0.035 * SR); t = np.arange(n) / SR
    golpe = sosfilt(butter(2, [1200, 6000], btype="band", fs=SR, output="sos"), RNG.standard_normal(n)) * np.exp(-t / 0.008)
    i = int((t0 + d) * SR); caja[i:i + n] += golpe / np.abs(golpe).max() * (0.22 + 0.08 * k)
n = int(0.85 * SR); t = np.arange(n) / SR
campana = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, a, d in ((2093, 1.0, 0.32), (2637, 0.7, 0.26), (3951, 0.35, 0.14), (5274, 0.18, 0.08)))
campana *= np.minimum(1, t / 0.003)
i = int((t0 + 0.16) * SR); campana = campana[:N - i]
caja[i:i + len(campana)] += campana / np.abs(campana).max() * 0.42
pista += paneo(caja, np.full(N, 0.35))

fin = int(0.25 * SR)
pista[-fin:] *= np.linspace(1, 0, fin)[:, None]
SALIDA.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(SALIDA), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(pista, -1, 1) * 32767).astype("<i2").tobytes())
print("listo:", SALIDA)
