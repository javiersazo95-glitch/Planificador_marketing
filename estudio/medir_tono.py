"""Mide si una frase cierra (el tono baja al final) o suena a pregunta (sube).

Uso (desde estudio/):  python -I medir_tono.py archivo1.mp3 [archivo2.mp3 ...]
Compara el tono del ultimo tramo con voz contra el del resto de la frase, en semitonos.
  final < -1   -> baja: cierra bien
  -1 a +1      -> plano
  final > +1   -> sube: suena a pregunta
"""
import subprocess
import sys

import numpy as np

FFMPEG = "C:/ffmpeg/ffmpeg"
SR = 16000


def leer(ruta):
    crudo = subprocess.run([FFMPEG, "-v", "error", "-i", ruta, "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"],
                           capture_output=True, check=True).stdout
    return np.frombuffer(crudo, np.int16).astype(np.float32) / 32768


def tonos(x):
    ven, paso = int(0.04 * SR), int(0.01 * SR)
    lo, hi = SR // 400, SR // 70
    umbral = 0.08 * np.sqrt(np.mean(x ** 2)) * 4
    f0 = []
    for i in range(0, len(x) - ven, paso):
        v = x[i:i + ven] - np.mean(x[i:i + ven])
        if np.sqrt(np.mean(v ** 2)) < umbral:
            f0.append(np.nan)
            continue
        ac = np.correlate(v, v, "full")[ven - 1:]
        ac /= ac[0] + 1e-9
        k = lo + int(np.argmax(ac[lo:hi]))
        f0.append(SR / k if ac[k] > 0.45 else np.nan)
    return np.array(f0)


def medir(ruta):
    f0 = tonos(leer(ruta))
    idx = np.where(~np.isnan(f0))[0]
    if len(idx) < 10:
        return None
    voz = f0[idx]
    n = max(5, len(voz) // 5)  # ultimo 20 % con voz
    cuerpo, final = np.median(voz[:-n]), np.median(voz[-n:])
    return 12 * np.log2(final / cuerpo), cuerpo, final


if __name__ == "__main__":
    for ruta in sys.argv[1:]:
        r = medir(ruta)
        if r is None:
            print(f"{ruta}: sin voz suficiente")
            continue
        st, c, f = r
        veredicto = "BAJA (cierra)" if st < -1 else "SUBE (pregunta)" if st > 1 else "plano"
        print(f"{ruta}: {st:+.1f} semitonos  ({c:.0f} Hz -> {f:.0f} Hz)  {veredicto}")
