"""Mezcla de sonido y cierre L2 del reel animado de tiendas «¿Tu catálogo vive en un cuaderno?».

Video mudo de Remotion (out/tiendas/tiendas_mudo.mp4) + música + efectos + voz (Cristian Cornejo, ElevenLabs)
-> out/tiendas/tiendas_audio.mp4 -> cierre L2 oficial con la línea para tiendas -> out/tiendas/tiendas_final.mp4

Las voces van en public/voz_tiendas/l1..l10.mp3. Los inicios = VOZ de src/reel_tiendas_b.jsx.
Uso (desde estudio/):  python -I sonido_gancho_tiendas.py  y  python -I mezclar_tiendas.py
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
TOTAL = 35.0                                   # = TT.total
VOZ_INICIOS = [0.45, 3.2, 6.5, 10.15, 13.35, 16.95, 20.45, 23.95, 27.35, 31.55]  # = VOZ
LINEA_CIERRE = "Registro gratis para tiendas"  # «1 mes gratis» solo si el equipo confirma el Fundador
CANALES = "stereo"                             # "stereo" porque hay sonidos con paneo
PISTAS = [(AQUI / "public" / "sfx_tiendas" / "gancho.wav", 0.0, -2)]  # (archivo, segundo, dB); sonido_gancho_tiendas.py

# (efecto, segundo, dB). En el gancho la mosca y la caja van aparte (pista estéreo).
EFECTOS = [
    # gancho y logo
    ("zoom", 1.55, -9), ("sello", 1.62, -13), ("ding", 2.95, -9), ("pop", 3.7, -7),
    # inventario digital (tres pasos)
    ("zoom", 6.35, -13), ("pop", 7.6, -11), ("pop", 8.8, -11),
    # patente
    ("zoom_salida", 9.95, -13), ("tecla", 10.35, -13), ("tecla", 10.55, -13), ("ding", 11.75, -14),
    # encargos
    ("deslizar", 13.2, -13), ("pop", 13.8, -12), ("clic", 14.6, -8), ("sello", 15.13, -9),
    # cotizaciones
    ("zoom", 16.75, -13), ("clic", 17.53, -8), ("papel", 18.4, -11), ("sello", 19.0, -10),
    # perfil para compartir
    ("deslizar", 20.3, -13), ("deslizar", 21.3, -12), ("clic", 22.23, -8), ("enviado", 22.45, -12),
    # pedido pagado
    ("zoom_salida", 23.75, -13), ("vibrar", 23.93, -10), ("ding", 24.0, -10), ("deslizar", 25.27, -12), ("sello", 25.87, -10),
    # Programa Fundador
    ("zoom", 27.15, -13), ("sello", 27.67, -9), ("pop", 28.53, -10), ("sting", 27.75, -19),
    # cierre en el mesón
    ("papel", 31.6, -14), ("pop", 32.4, -8), ("pop", 32.62, -8), ("sting", 32.45, -16),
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
    cr.unir(reel, TOTAL, final, salida, canales=2 if CANALES == "stereo" else 1)


if __name__ == "__main__":
    con_audio = OUT / "tiendas_audio.mp4"
    mezclar(OUT / "tiendas_mudo.mp4", con_audio)
    cierre(con_audio, OUT / "tiendas_final.mp4")
    print("listo:", OUT / "tiendas_final.mp4")
