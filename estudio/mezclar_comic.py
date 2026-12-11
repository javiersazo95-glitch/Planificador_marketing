"""Pone voz y efectos a las escenas animadas del comic (capitulo 1), una por una para aprobarlas.

out/comic/e<N>_mudo.mp4 -> out/comic/e<N>.mp4. Los tiempos van en segundos y calzan con src/comic/anim.jsx.
Render: npx remotion render src/index.jsx Cap1E1 out/comic/e1_mudo.mp4 --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe" --gl=swangle
Uso (desde estudio/):  python -I mezclar_comic.py 1
"""
import subprocess
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
SFX = AQUI.parent / ".claude/skills/publicidad-repuestop/plantillas/sfx"
VOZ = AQUI / "public" / "comic" / "voz"
OUT = AQUI / "out" / "comic"

# escena: (duracion, [(voz, segundo)], [(efecto, segundo, dB)])
ESCENAS = {
    1: (3.5, [("v1", 39 / 30)], [("sello", 5 / 30, -14), ("pop", 14 / 30, -12), ("pop", 20 / 30, -11), ("pop", 26 / 30, -10), ("pop", 36 / 30, -15)]),
    2: (114 / 30, [("v2", 44 / 30)], [("pop", 4 / 30, -11), ("pop", 14 / 30, -10), ("pop", 24 / 30, -9), ("sello", 35 / 30, -9),
                                      ("papel", 8 / 30, -17), ("pop", 41 / 30, -16), ("pop", 72 / 30, -13)]),
    3: (128 / 30, [("v3", 18 / 30)], [("deslizar", 12 / 30, -12), ("pop", 15 / 30, -16), ("pop", 20 / 30, -17), ("ding", 44 / 30, -15)]),
    4: (100 / 30, [("v4", 14 / 30)], [("pop", 11 / 30, -16), ("tecla", 59 / 30, -10), ("tecla", 67 / 30, -10), ("tecla", 75 / 30, -10),
                                      ("zoom", 82 / 30, -11)]),
    # vistas desde los ojos de Seba (5 = escribe la falla, 6 = llega el diagnostico)
    5: (112 / 30, [], [("tecla", c / 30, -6) for c in (*range(9, 34, 5), *range(41, 96, 5))]),
    6: (100 / 30, [("v6", 28 / 30)], [("vibrar", 6 / 30, -9), ("deslizar", 12 / 30, -12), ("ding", 24 / 30, -11), ("pop", 25 / 30, -17)]),
    # Don Lucho y el Cunado (matraca, choque con las cajas y caida)
    7: (134 / 30, [("v7l", 12 / 30), ("v7c", 62 / 30)], [("clic", 1 / 30, -13), ("clic", 47 / 30, -17), ("pop", 9 / 30, -17),
                                                       ("sello", 52 / 30, -7), ("papel", 54 / 30, -12), ("pop", 59 / 30, -17),
                                                       ("sello", 96 / 30, -17)]),
    # enfoque nuevo (10-dic): Don Cobra marca su lista y dice «Esto le va a salir caro.»
    "n1": (118 / 30, [("n1_cobra", 40 / 30)], [("sello", 5 / 30, -14), ("deslizar", 6 / 30, -14), ("clic", 16 / 30, -10), ("clic", 22 / 30, -10),
                                              ("clic", 28 / 30, -10), ("papel", 33 / 30, -14), ("pop", 36 / 30, -15), ("pop", 38 / 30, -16)]),
    # Seba suspira: «Ya cambie... tres.» (Don Cobra al fondo)
    "n2": (126 / 30, [("n2_seba", 30 / 30)], [("pop", 4 / 30, -11), ("pop", 14 / 30, -10), ("pop", 24 / 30, -9), ("sello", 35 / 30, -9),
                                             ("papel", 8 / 30, -17), ("pop", 48 / 30, -16), ("pop", 101 / 30, -13)]),
    # Repuestin llega volando y muestra Fallas (dos frases)
    "n3": (186 / 30, [("n3_repuestin_a", 20 / 30), ("n3_repuestin_b", 118 / 30)],
           [("deslizar", 0, -10), ("deslizar", 16 / 30, -13), ("pop", 17 / 30, -17), ("pop", 116 / 30, -16), ("ding", 144 / 30, -15),
            ("pop", 150 / 30, -15), ("pop", 156 / 30, -15), ("pop", 162 / 30, -15)]),
    # Don Lucho y Don Cobra (matraca, choque con las cajas y caida; Don Cobra no habla)
    "n7": (112 / 30, [("v7l", 12 / 30)], [("clic", 1 / 30, -13), ("clic", 47 / 30, -17), ("pop", 9 / 30, -17),
                                         ("sello", 52 / 30, -7), ("papel", 54 / 30, -12), ("sello", 96 / 30, -17)]),
    # Seba enciende el auto y se va; Repuestin cierra con el mensaje
    "n8": (134 / 30, [("n8_repuestin", 20 / 30)], [("motor", 0, -16), ("pop", 6 / 30, -15), ("pop", 18 / 30, -17), ("whoosh_auto", 104 / 30, -11)]),
    # sonido real (BigSoundBank, CC0): A = ralenti y partida del mismo auto; B = arranca y se aleja
    "n8a": (222 / 30, [("n8_repuestin", 20 / 30), ("n8_repuestin_b", 118 / 30)], [("real:auto_ralenti", 0, -8), ("real:auto_sale", 98 / 30, -1), ("pop", 6 / 30, -15), ("pop", 18 / 30, -17), ("pop", 116 / 30, -16)]),
    "n8b": (134 / 30, [("n8_repuestin", 20 / 30)], [("real:auto_parte", 0, -5), ("pop", 6 / 30, -15), ("pop", 18 / 30, -17)]),
}


def mezclar(n):
    total, voces, efectos = ESCENAS[n]
    ent = ["-i", OUT / f"e{n[:2] if isinstance(n, str) else n}_mudo.mp4"]
    fil, et = [], []
    pistas = [(VOZ / f"{v}.mp3", t, 0) for v, t in voces] + [((AQUI / "public" / "comic" / "sfx" / f"{e[5:]}.wav") if e.startswith("real:") else SFX / f"{e}.wav", t, db) for e, t, db in efectos]
    for k, (arch, t, db) in enumerate(pistas, 1):
        ent += ["-i", arch]
        ms = int(t * 1000)
        fil.append(f"[{k}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={db}dB,adelay={ms}|{ms}[p{k}]")
        et.append(f"[p{k}]")
    fil.append("".join(et) + f"amix=inputs={len(et)}:normalize=0,apad=whole_dur={total},alimiter=limit=0.8,atrim=0:{total}[a]")
    salida = OUT / f"e{n}.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, ent), "-filter_complex", ";".join(fil), "-map", "0:v", "-map", "[a]",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", str(total), str(salida)], check=True)
    print("listo:", salida)


if __name__ == "__main__":
    n = sys.argv[1]
    mezclar(int(n) if n.isdigit() else n)
