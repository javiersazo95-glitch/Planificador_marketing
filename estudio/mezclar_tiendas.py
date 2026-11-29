"""Mezcla de sonido y cierre L2 del reel animado de tiendas «¿Tu catálogo vive en un cuaderno?».

Video mudo de Remotion (out/tiendas/tiendas_mudo.mp4) + música + efectos + voz (Cristian Cornejo, ElevenLabs)
-> out/tiendas/tiendas_audio.mp4 -> cierre L2 oficial con la línea para tiendas -> out/tiendas/tiendas_final.mp4

Las voces van en public/voz_tiendas/l1..l6.mp3. Los inicios = VOZ de src/reel_tiendas_b.jsx.
Uso (desde estudio/):  python -I mezclar_tiendas.py
"""
import subprocess
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent
SKILL = RAIZ / ".claude/skills/publicidad-repuestop"
SFX = SKILL / "plantillas/sfx"
MUSICA = Path(r"C:\Users\SMK GAMING\Downloads\Repuestop\Edicion\redes\musica\pixabay_the-mountain_upbeat-corporate_576594.mp3")
OUT = AQUI / "out" / "tiendas"
VOZ_DIR = AQUI / "public" / "voz_tiendas"
TOTAL = 22.6                                   # = TT.total
VOZ_INICIOS = [0.4, 4.1, 7.8, 11.4, 15.3, 18.6]   # = VOZ
LINEA_CIERRE = "Registro gratis para tiendas"  # «1 mes gratis» solo si el equipo confirma el Fundador
CANALES = "mono"                               # "stereo" si hay sonidos con paneo
PISTAS = []                                    # (archivo, segundo, dB): sonidos extra que bajan un poco con la voz

# (efecto, segundo, dB)
EFECTOS = [
    ("pop", 0.15, -8),
    ("papel", 0.87, -16), ("papel", 1.6, -16), ("papel", 2.33, -16), ("papel", 3.07, -16),
    ("ding", 3.85, -9), ("pop", 4.6, -7),
    ("zoom", 7.55, -13), ("deslizar", 9.45, -15), ("sello", 11.72, -10),
    ("whoosh_auto", 12.72, -16), ("pop", 13.35, -9),
    ("zoom_salida", 14.95, -13), ("vibrar", 15.13, -10), ("ding", 15.25, -10),
    ("deslizar", 16.47, -12), ("sello", 17.1, -10),
    ("papel", 18.6, -14), ("pop", 19.2, -8), ("pop", 19.42, -8), ("sting", 19.1, -16),
]


def run(*a):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, a)], check=True)


def mezclar(video, salida):
    ent = ["-i", video, "-i", MUSICA]
    fil = [f"[1:a]atrim=0:{TOTAL},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts={CANALES},volume=-21dB,"
           f"afade=t=in:d=0.6,afade=t=out:st={TOTAL - 1.0}:d=1.0[mus]"]
    k = 2
    et = []
    for nombre, t, db in EFECTOS:
        ent += ["-i", SFX / f"{nombre}.wav"]
        ms = int(t * 1000)
        fil.append(f"[{k}:a]aformat=sample_rates=48000:channel_layouts={CANALES},volume={db}dB,adelay={ms}|{ms}[e{k}]")
        et.append(f"[e{k}]")
        k += 1
    fil.append("".join(et) + f"amix=inputs={len(et)}:normalize=0,apad=whole_dur={TOTAL}[fx]")
    vet = []
    for i, ini in enumerate(VOZ_INICIOS, 1):
        ent += ["-i", VOZ_DIR / f"l{i}.mp3"]
        ms = int(ini * 1000)
        fil.append(f"[{k}:a]aformat=sample_rates=48000:channel_layouts={CANALES},adelay={ms}|{ms}[v{k}]")
        vet.append(f"[v{k}]")
        k += 1
    llaves = "".join(f"[llave{j}]" for j in range(len(PISTAS) + 1))
    fil.append("".join(vet) + f"amix=inputs={len(vet)}:normalize=0,apad=whole_dur={TOTAL},asplit={len(PISTAS) + 2}[voz]{llaves}")
    fil.append("[mus][llave0]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[musb]")
    extras = ""
    for j, (arch, t, db) in enumerate(PISTAS, 1):
        ent += ["-i", arch]
        ms = int(t * 1000)
        fil.append(f"[{k}:a]aformat=sample_rates=48000:channel_layouts={CANALES},volume={db}dB,adelay={ms}|{ms},apad=whole_dur={TOTAL}[p{j}]")
        fil.append(f"[p{j}][llave{j}]sidechaincompress=threshold=0.08:ratio=1.6:attack=20:release=250[pb{j}]")
        extras += f"[pb{j}]"
        k += 1
    fil.append(f"[musb][fx][voz]{extras}amix=inputs={3 + len(PISTAS)}:normalize=0,loudnorm=I=-16:TP=-2:LRA=11,atrim=0:{TOTAL}[a]")
    run(*ent, "-filter_complex", ";".join(fil), "-map", "0:v", "-map", "[a]", "-c:v", "copy",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2" if CANALES == "stereo" else "1", "-t", TOTAL, salida)


def cierre(reel, salida):
    sys.path.insert(0, str(SKILL / "scripts" / "diseno"))
    import cierre_reels as cr
    cr.TMP.mkdir(parents=True, exist_ok=True)
    mudo = cr.TMP / "anim_tiendas_registro.mp4"
    cr.video_cierre(LINEA_CIERRE, 5.6, mudo, con_capas=True)
    final = cr.TMP / "cierre_tiendas_registro.mp4"
    cr.audio_cierre(mudo, [], 2.75, 5.6, final)
    cr.unir(reel, TOTAL, final, salida)


if __name__ == "__main__":
    con_audio = OUT / "tiendas_audio.mp4"
    mezclar(OUT / "tiendas_mudo.mp4", con_audio)
    cierre(con_audio, OUT / "tiendas_final.mp4")
    print("listo:", OUT / "tiendas_final.mp4")
