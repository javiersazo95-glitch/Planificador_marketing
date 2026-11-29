"""Sonido del auto que pasa de largo (gancho del reel de talleres): estéreo, de izquierda a derecha.

Motor real (BigSoundBank, CC0): bsb_2996 «Car Passing 50km/h #12» (auto que pasa) + bsb_0534 «AC Cobra Engine» (tirones y acelerón),
más dos explosiones del escape («¡PUF!») hechas con código. El paneo sigue la posición del auto en pantalla
(misma curva que autoX de src/reel_talleres_gancho.jsx).
-> public/sfx_talleres/auto_gancho.wav        Uso (desde estudio/):  python -I sonido_gancho_talleres.py
"""
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, sosfilt

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent / ".claude/skills/publicidad-repuestop/scripts/diseno"))
from rutas import ED  # noqa: E402

SON = ED / "sonidos_cierre"
SALIDA = AQUI / "public" / "sfx_talleres" / "auto_gancho.wav"
SR, DUR, FPS = 48000, 3.9, 30
N = int(DUR * SR)
T = np.arange(N) / SR
RNG = np.random.default_rng(7)


def leer(nombre):
    crudo = subprocess.run(["ffmpeg", "-v", "error", "-i", str(SON / nombre), "-ac", "1", "-ar", str(SR),
                            "-f", "f32le", "-"], check=True, capture_output=True).stdout
    return np.frombuffer(crudo, dtype=np.float32).astype(float)


def rms(x):
    return np.sqrt(np.mean(x ** 2) + 1e-12)


def curva(puntos):
    t, v = zip(*puntos)
    return np.interp(T, t, v)


def poner(destino, trozo, t0, fi=0.05, fo=0.2):
    trozo = trozo.copy()
    a, b = int(fi * SR), int(fo * SR)
    trozo[:a] *= np.linspace(0, 1, a)
    trozo[-b:] *= np.linspace(1, 0, b)
    i = int(t0 * SR)
    largo = max(0, min(len(trozo), len(destino) - i))
    destino[i:i + largo] += trozo[:largo]


def auto_x(f):
    """Centro del auto en pantalla en el cuadro f (igual que autoX del video)."""
    if f < 34:
        u = f / 34
        return 20 + (430 - 20) * (1 - (1 - u) ** 2)
    if f < 54:
        return 430 + (570 - 430) * (f - 34) / 20
    u = min(1.0, (f - 54) / 34)
    return 570 + (1720 - 570) * u ** 2


# 1) auto que pasa: el momento más fuerte de la grabación cae cuando el auto acelera frente al taller
paso = leer("bsb_2996.mp3")
bloque = SR // 10
niveles = [rms(paso[i:i + bloque]) for i in range(0, len(paso) - bloque, bloque)]
pico = (int(np.argmax(niveles)) + 0.5) * bloque / SR
i0 = int(max(0, pico - 2.15) * SR)
base = paso[i0:i0 + N]
base = np.pad(base, (0, N - len(base)))
base *= 0.12 / rms(base[int(1.2 * SR):int(2.8 * SR)])
base *= curva([(0, 1.7), (0.7, 1.4), (1.6, 1.0), (2.9, 1.0), (3.45, 0.45), (3.9, 0)])

# 2) motor fallando mientras casi se detiene, y acelerón al irse
cobra = leer("bsb_0534.mp3")
tirones = np.zeros(N)
seg = cobra[int(3.0 * SR):int(5.1 * SR)]
poner(tirones, seg * (0.10 / rms(seg)), 0.0, 0.03, 0.35)
# cortes cortos: el motor «tose»
corte = curva([(0, 1), (0.27, 1), (0.31, 0.15), (0.40, 1), (0.66, 1), (0.70, 0.1), (0.80, 1),
               (1.05, 1), (1.09, 0.2), (1.18, 1), (1.45, 1), (1.50, 0.15), (1.60, 1), (3.9, 1)])
base *= 0.55 + 0.45 * corte
tirones *= corte
acel = cobra[int(0.6 * SR):int(1.9 * SR)]
poner(tirones, acel * (0.13 / rms(acel)), 1.78, 0.12, 0.45)

# 3) explosiones del escape, en los cuadros donde aparece «¡PUF!»
pufs = np.zeros(N)
for cuadro, fuerza in ((3, 1.0), (38, 0.85)):
    n = int(0.28 * SR); t = np.arange(n) / SR
    ruido = sosfilt(butter(2, [90, 1500], btype="band", fs=SR, output="sos"), RNG.standard_normal(n))
    golpe = ruido / np.abs(ruido).max() * np.exp(-t / 0.045)
    golpe += 0.9 * np.sin(2 * np.pi * (85 - 90 * t) * t) * np.exp(-t / 0.09)
    golpe *= np.minimum(1, t / 0.002)
    poner(pufs, golpe / np.abs(golpe).max() * 0.62 * fuerza, cuadro / FPS, 0.001, 0.05)

mono = base + tirones + pufs

# 4) paneo: izquierda -> derecha siguiendo al auto (potencia constante)
pan = np.array([np.clip((auto_x(t * FPS) - 540) / 480, -0.96, 0.96) for t in T[::480]])
pan = np.interp(T, T[::480], pan)
ang = (pan + 1) * np.pi / 4
est = np.stack([mono * np.cos(ang), mono * np.sin(ang)], axis=1)
fin = int(0.35 * SR)
est[-fin:] *= np.linspace(1, 0, fin)[:, None]
est *= 0.8 / np.abs(est).max()

SALIDA.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(SALIDA), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((est * 32767).astype("<i2").tobytes())
print("listo:", SALIDA, "| pico de la grabación en", round(pico, 2), "s")
for a, b in ((0, 0.6), (0.6, 1.2), (1.2, 1.8), (1.8, 2.4), (2.4, 3.0), (3.0, 3.6)):
    x = est[int(a * SR):int(b * SR)]
    i, d = (20 * np.log10(rms(x[:, k])) for k in (0, 1))
    print(f"{a:.1f}-{b:.1f}s  izq {i:6.1f} dB  der {d:6.1f} dB")
