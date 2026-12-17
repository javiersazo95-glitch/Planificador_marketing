"""Sonidos propios del reel «La segunda puerta» (hechos con código, sin grabaciones de terceros):
cortina metálica que baja / sube, campanilla de la puerta y grillos. -> public/sfx_puerta/*.wav
Uso (desde estudio/):  python -I sonido_puerta.py
"""
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, sosfilt

SAL = Path(__file__).resolve().parent / "public" / "sfx_puerta"
SR = 48000
R = np.random.default_rng(7)
banda = lambda x, a, b: sosfilt(butter(2, [a, b], btype="band", fs=SR, output="sos"), x)


def guardar(nombre, x, pico=0.8):
    x = x / np.abs(x).max() * pico
    f = int(0.03 * SR)
    x[-f:] *= np.linspace(1, 0, f)
    SAL.mkdir(parents=True, exist_ok=True)
    with wave.open(str(SAL / f"{nombre}.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype("<i2").tobytes())


def lamas(dur, paso0, paso1):
    """traqueteo: un golpecito metálico por cada lama de la cortina"""
    x = np.zeros(int((dur + 0.7) * SR)); t = 0.0
    while t < dur:
        n = int(0.06 * SR); tt = np.arange(n) / SR
        g = banda(R.standard_normal(n), 500, 5200) * np.exp(-tt / 0.012)
        g += 0.35 * np.sin(2 * np.pi * R.uniform(900, 1500) * tt) * np.exp(-tt / 0.02)
        i = int(t * SR); x[i:i + n] += g * R.uniform(0.6, 1)
        t += np.interp(t / dur, [0, 1], [paso0, paso1])
    return x


baja = lamas(0.85, 0.055, 0.026)
n = int(0.6 * SR); tt = np.arange(n) / SR; i = int(0.85 * SR)
golpe = banda(R.standard_normal(n), 60, 900) * np.exp(-tt / 0.07) * 2.6 + np.sin(2 * np.pi * 74 * tt) * np.exp(-tt / 0.09) * 1.6
golpe += 0.5 * sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt / 0.16) for f in (410, 655, 1130)) / 3
baja[i:i + n] += golpe[:len(baja) - i]
guardar("cortina_baja", baja)
guardar("cortina_sube", lamas(1.4, 0.07, 0.05), 0.55)

n = int(1.3 * SR); tt = np.arange(n) / SR
tin = lambda f, t0: np.where(tt >= t0, sum(a * np.sin(2 * np.pi * f * m * (tt - t0)) * np.exp(-np.clip(tt - t0, 0, None) / d) for m, a, d in ((1, 1, 0.35), (2.76, 0.45, 0.16), (5.4, 0.2, 0.07))), 0)
guardar("campanilla", tin(1568, 0) + 0.8 * tin(2093, 0.13), 0.6)

n = int(9 * SR); tt = np.arange(n) / SR
g = sum(np.sin(2 * np.pi * f * tt) * (np.sin(2 * np.pi * 27 * tt + p) > 0) * (np.sin(2 * np.pi * v * tt + p) > 0.1) * a for f, v, p, a in ((4250, 1.15, 0, 1), (3900, 0.83, 2, 0.6)))
g = banda(g, 3000, 5200) * np.minimum(1, tt / 0.8) * np.minimum(1, (9 - tt) / 0.8)
guardar("grillos", g, 0.35)
