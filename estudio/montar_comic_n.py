"""Video completo del capitulo 1, enfoque nuevo (10-dic): Don Cobra y Repuestin. Escenas seguidas, musica y cierre L2.

Orden: n1, n2, n3 (nuevas), 4, 5, 6 (aprobadas el 30-nov), n7, n8 (nuevas). out/comic/en1_mudo.mp4 / e4_mudo.mp4 ...
-> out/comic/cap1n_sin_cierre.mp4 -> out/comic/cap1n_final.mp4
Voces y efectos de cada escena salen de ESCENAS (mezclar_comic.py), asi el sonido aprobado no cambia.
Musica: «Happy Ukulele», BombinSound (Pixabay Content License; ver licencias.md junto a la pista).
Uso (desde estudio/):  python -I montar_comic_n.py
"""
import re
import subprocess
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
SKILL = AQUI.parent / ".claude/skills/publicidad-repuestop"
sys.path.insert(0, str(AQUI))
sys.path.insert(0, str(SKILL / "scripts" / "diseno"))
from mezclar_comic import ESCENAS, SFX, VOZ, OUT  # noqa: E402
import cierre_reels as cr  # noqa: E402

MUSICA = cr.ED / "musica" / "pixabay_bombinsound_happy-ukulele_512480.mp3"
VOZ_DB = -19.0  # volumen medio al que se igualan todas las voces
ORDEN = ["n1", "n2", "n3", 4, 5, 6, "n7", "n8"]
MEZCLA = {"n8": "n8a"}  # la escena 8 usa el sonido real A (aprobado el 11-dic)
CORTES = {"n2": -17, "n3": -17, 4: -17, "n7": -17, "n8": -17}  # golpe suave al entrar a esas escenas (4->5->6 ya enlazan solas)


def mudo_de(n):
    return OUT / (f"e{n}_mudo.mp4" if isinstance(n, int) else f"e{n}_mudo.mp4")


def efecto(e):
    return (AQUI / "public" / "comic" / "sfx" / f"{e[5:]}.wav") if e.startswith("real:") else SFX / f"{e}.wav"


def run(*a):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, a)], check=True)


def volumen(ruta):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(ruta), "-af", "volumedetect", "-vn", "-f", "null", "-"], capture_output=True, text=True)
    return float(re.search(r"mean_volume: (-?[\d.]+)", r.stderr).group(1))


def montar():
    lista = OUT / "cap1n_lista.txt"
    lista.write_text("".join(f"file '{mudo_de(n).as_posix()}'\n" for n in ORDEN), encoding="utf-8")
    pistas_voz, pistas_fx, inicio = [], [], 0.0
    for n in ORDEN:
        total, voces, efectos = ESCENAS[MEZCLA.get(n, n)]
        pistas_voz += [(VOZ / f"{v}.mp3", inicio + t, round(VOZ_DB - volumen(VOZ / f"{v}.mp3"), 1)) for v, t in voces]
        pistas_fx += [(efecto(e), inicio + t, db) for e, t, db in efectos]
        if n in CORTES:
            pistas_fx.append((SFX / "corte.wav", max(0, inicio - 0.08), CORTES[n]))
        inicio += total
    total = round(inicio, 3)

    mudo = OUT / "cap1n_mudo.mp4"
    run("-f", "concat", "-safe", "0", "-i", lista, "-c", "copy", mudo)
    ent = ["-i", mudo, "-i", MUSICA]
    fil = [f"[1:a]atrim=0:{total},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,volume=-20dB,"
           f"afade=t=in:d=0.4,afade=t=out:st={total - 0.8:.3f}:d=0.8[mus]"]
    k = 2
    grupos = {}
    for grupo, pistas in (("voz", pistas_voz), ("fx", pistas_fx)):
        nombres = []
        for arch, t, db in pistas:
            ent += ["-i", arch]
            ms = int(t * 1000)
            fil.append(f"[{k}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={db}dB,adelay={ms}|{ms}[p{k}]")
            nombres.append(f"[p{k}]")
            k += 1
        grupos[grupo] = nombres
    for grupo, nombres in grupos.items():
        fil.append("".join(nombres) + f"amix=inputs={len(nombres)}:normalize=0,apad=whole_dur={total}[{grupo}]")
    fil.append("[voz]asplit=2[vozf][llave]")
    fil.append("[mus][llave]sidechaincompress=threshold=0.025:ratio=6:attack=20:release=300[musb]")
    fil.append(f"[musb][fx][vozf]amix=inputs=3:normalize=0,loudnorm=I=-16:TP=-2:LRA=11,atrim=0:{total}[a]")
    sin_cierre = OUT / "cap1n_sin_cierre.mp4"
    run(*ent, "-filter_complex", ";".join(fil), "-map", "0:v", "-map", "[a]", "-c:v", "copy",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", "-t", total, sin_cierre)

    cr.TMP.mkdir(parents=True, exist_ok=True)
    anim = cr.TMP / "anim_comic_cap1n.mp4"
    cr.video_cierre(cr.COMPRADORES, 5.6, anim, con_capas=True)
    cierre = cr.TMP / "cierre_comic_cap1n.mp4"
    cr.audio_cierre(anim, [], 2.75, 5.6, cierre)
    final = OUT / "cap1n_final.mp4"
    cr.unir(sin_cierre, total, cierre, final, canales=2)
    print(f"listo: {final} (escenas {total:.2f}s + cierre 5.6s)")


if __name__ == "__main__":
    montar()
