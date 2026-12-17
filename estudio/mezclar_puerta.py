"""Mezcla y cierre L2 del reel «La segunda puerta» (17-dic-2026).

out/puerta/puerta_mudo.mp4 (Remotion, entrada src/puerta_index.jsx) + narración de Repuestín + música + efectos
-> out/puerta/puerta_audio.mp4 -> cierre L2 -> out/puerta/puerta_final.mp4
Render: npx remotion render src/puerta_index.jsx ReelPuerta out/puerta/puerta_mudo.mp4
        --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe" --gl=angle --concurrency=4 --timeout=120000
Uso (desde estudio/):  python -I sonido_puerta.py  y  python -I mezclar_puerta.py
"""
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
SKILL = AQUI.parent / ".claude/skills/publicidad-repuestop"
sys.path.insert(0, str(SKILL / "scripts" / "diseno"))
import cierre_reels as cr  # noqa: E402

SFX, PROPIO, REAL = SKILL / "plantillas/sfx", AQUI / "public/sfx_puerta", AQUI / "public/comic/sfx"
OUT = AQUI / "out" / "puerta"
MUSICA = cr.ED / "musica" / "pixabay_bombinsound_happy-ukulele_512480.mp3"
TOTAL, V0 = 45.2, 0.35
LINEA = "Registra tu tienda hoy"   # sin «gratis» ni precios: los planes de tiendas cambian pronto (16-dic)

EFECTOS = [  # (carpeta, nombre, segundo, dB)
    (SFX, "pop", 0.05, -14), (REAL, "auto_sale", 0.9, -24),
    (SFX, "pop", 5.2, -10), (SFX, "pop", 5.45, -10), (SFX, "sello", 6.1, -13),
    (SFX, "zoom", 7.2, -13), (SFX, "sting", 8.3, -15),
    (SFX, "corte", 9.25, -15), (SFX, "pop", 10.15, -14), (SFX, "papel", 11.5, -12),
    (SFX, "corte", 13.2, -15), (PROPIO, "cortina_baja", 13.95, -8), (PROPIO, "grillos", 15.2, -23),
    (PROPIO, "cortina_baja", 16.95, -11), (SFX, "zoom", 18.1, -14), (PROPIO, "campanilla", 19.2, -10), (SFX, "pop", 20.25, -13),
    (SFX, "corte", 21.6, -15), (PROPIO, "grillos", 21.75, -24), (SFX, "deslizar", 24.0, -12),
    (SFX, "tecla", 24.5, -14), (SFX, "tecla", 24.72, -14), (SFX, "tecla", 24.94, -14), (SFX, "tecla", 25.16, -14), (SFX, "clic", 25.65, -9),
    (SFX, "ding", 26.1, -13),
    (SFX, "corte", 27.47, -15), (SFX, "vibrar", 28.7, -11), (SFX, "ding", 28.8, -10), (SFX, "sello", 30.0, -10),
    (SFX, "corte", 30.57, -15), (SFX, "deslizar", 30.75, -14), (SFX, "clic", 33.6, -8), (SFX, "enviado", 34.1, -11),
    (SFX, "corte", 35.25, -15), (SFX, "pop", 36.2, -12), (SFX, "ding", 37.3, -14), (SFX, "zoom", 38.3, -15), (PROPIO, "cortina_sube", 39.1, -13),
    (SFX, "corte", 40.57, -15), (SFX, "pop", 40.85, -13), (SFX, "pop", 41.5, -12), (PROPIO, "campanilla", 43.1, -9), (SFX, "sello", 43.55, -12),
]


def mezclar(video, salida):
    fmt = "aformat=sample_rates=48000:channel_layouts=stereo"
    ent = ["-i", video, "-i", MUSICA, "-i", AQUI / "public/voz_puerta/narracion.mp3"]
    ms = int(V0 * 1000)
    fil = [f"[1:a]atrim=0:{TOTAL},asetpts=PTS-STARTPTS,{fmt},volume=-19dB,afade=t=in:d=0.3,afade=t=out:st={TOTAL - 0.9}:d=0.9[mus]",
           f"[2:a]{fmt},adelay={ms}|{ms},loudnorm=I=-17:TP=-2:LRA=7,aresample=48000,apad=whole_dur={TOTAL},asplit=3[voz][l1][l2]"]
    et = []
    for k, (c, n, t, db) in enumerate(EFECTOS, 3):
        ent += ["-i", c / f"{n}.wav"]
        ms = int(t * 1000)
        fil.append(f"[{k}:a]{fmt},volume={db}dB,adelay={ms}|{ms}[e{k}]")
        et.append(f"[e{k}]")
    fil.append("".join(et) + f"amix=inputs={len(et)}:normalize=0,apad=whole_dur={TOTAL}[fx]")
    fil.append("[mus][l1]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=350[m2]")
    fil.append("[fx][l2]sidechaincompress=threshold=0.08:ratio=1.8:attack=15:release=200[f2]")
    fil.append(f"[m2][f2][voz]amix=inputs=3:normalize=0,loudnorm=I=-16:TP=-2:LRA=11,atrim=0:{TOTAL}[a]")
    cr.run(*ent, "-filter_complex", ";".join(fil), "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-t", TOTAL, salida)


if __name__ == "__main__":
    mezclar(OUT / "puerta_mudo.mp4", OUT / "puerta_audio.mp4")
    cr.TMP.mkdir(parents=True, exist_ok=True)
    mudo, fin = cr.TMP / "anim_puerta.mp4", cr.TMP / "cierre_puerta.mp4"
    if "--mismo-cierre" not in sys.argv:
        cr.video_cierre(LINEA, 5.6, mudo, con_capas=True)
        cr.audio_cierre(mudo, [], 2.75, 5.6, fin)
    cr.unir(OUT / "puerta_audio.mp4", TOTAL, fin, OUT / "puerta_final.mp4", canales=2)
    print("listo", OUT / "puerta_final.mp4")
