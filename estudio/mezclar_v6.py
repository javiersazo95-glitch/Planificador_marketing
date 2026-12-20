"""Mezcla y cierre L2 del reel de tiendas v6 (18-dic-2026).

Render:
  npx remotion render src/reel_v6.jsx ReelV6 out/v6/v6_mudo.mp4 --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe" --gl=angle --concurrency=4 --timeout=120000 --crf=16 --muted
Uso (desde estudio/):
  python -I preparar_v6.py  &&  python -I mezclar_v6.py
"""
import json
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import mezclar_puerta as m  # noqa: E402  (rutas, música, SFX y cierre L2)

OUT = AQUI / "out" / "v6"
OUT.mkdir(parents=True, exist_ok=True)
D = json.loads((AQUI / "src/v6_datos.json").read_text(encoding="utf-8"))
TOTAL = round(D["total"] + 0.05, 2)
T = D["escenas"]


def dice(id_frase, palabra, k=0):
    fr = next(x for x in D["frases"] if x["id"] == id_frase)
    matches = [p[1] for p in fr["pal"] if p[0].lower().strip("¿¡,.:?!…«»\"'") == palabra.lower()]
    return matches[k] if len(matches) > k else fr["ini"]


S, P = m.SFX, m.PROPIO

# Efectos de sonido sincronizados con cada escena y acción
EF = [
    # 1. Calle dos tiendas
    (S, "pop", 0.05, -13),
    (S, "pop", dice("01_calle", "mismo") - 0.2, -12),
    # 2. Segunda puerta de Carmen
    (S, "corte", T["carmen"] - 0.12, -15),
    (S, "zoom", T["carmen"] + 0.05, -13),
    (P, "campanilla", dice("02_carmen", "segunda") - 0.1, -11),
    # 3. Ventas reales
    (S, "corte", T["ventas"] - 0.12, -15),
    (S, "deslizar", T["ventas"] + 0.05, -12),
    (S, "ding", dice("03_ventas", "pedidos") - 0.1, -12),
    (S, "ding", dice("03_ventas", "chile") - 0.25, -14),
    # 4. Luis espera y cierra cortina
    (S, "corte", T["cierra"] - 0.12, -15),
    (S, "papel", T["cierra"] + 0.25, -13),
    (P, "cortina_baja", dice("04_cierra", "sin") + 0.18, -9),
    (S, "sello", dice("04_cierra", "sin") + 1.15, -11),
    # 5. Búsqueda por patente real
    (S, "corte", T["busqueda"] - 0.12, -15),
    (S, "deslizar", T["busqueda"] + 0.28, -12),
    (S, "pop", dice("05_busqueda", "patente") - 0.5, -12),
    *[(S, "tecla", dice("05_busqueda", "patente") - 0.2 + k * 0.13, -15) for k in range(5)],
    (S, "clic", dice("05_busqueda", "patente") + 0.55, -10),
    (S, "sello", dice("05_busqueda", "ve") + 0.2, -12),
    (S, "ding", dice("05_busqueda", "apareces") - 0.15, -13),
    # 6. Duda de Luis
    (S, "corte", T["duda"] - 0.12, -15),
    (S, "pop", T["duda"] + 0.15, -13),
    # 7. Carga asistida RepuesTop
    (S, "corte", T["carga"] - 0.12, -15),
    (S, "deslizar", dice("07_carga", "pasa") - 0.25, -12),
    (S, "pop", dice("07_carga", "hacen") - 0.2, -11),
    (S, "sello", dice("07_carga", "dedica") - 0.35, -10),
    (S, "ding", dice("07_carga", "vender") - 0.1, -12),
    # 8. Redención: Luis reabre y vende
    (S, "corte", T["reabre"] - 0.12, -15),
    (P, "cortina_sube", T["reabre"] + 0.2, -11),
    (P, "campanilla", T["reabre"] + 0.95, -11),
    *[(S, "papel", T["reabre"] + x, -12) for x in (1.0, 1.25, 1.5)],
    (S, "ding", T["reabre"] + 1.8, -12),
    (S, "ding", T["reabre"] + 2.35, -14),
    # 9. Web y app Google Play
    (S, "corte", T["final"] - 0.12, -15),
    (S, "deslizar", max(T["final"], dice("09_final", "app") - 0.55), -12),
    (S, "pop", max(T["final"], dice("09_final", "google") - 0.25), -10),
    (S, "sello", max(T["final"], dice("09_final", "registra") - 0.1), -12),
]


def mezclar(video, salida):
    fmt = "aformat=sample_rates=48000:channel_layouts=stereo"
    ent = ["-i", video, "-i", m.MUSICA, "-i", AQUI / "public/voz_v6/narracion.wav"]
    fil = [
        f"[1:a]atrim=0:{TOTAL},asetpts=PTS-STARTPTS,{fmt},volume=-19dB,afade=t=in:d=0.3,afade=t=out:st={TOTAL - 0.9}:d=0.9[mus]",
        f"[2:a]{fmt},loudnorm=I=-17:TP=-2:LRA=7,aresample=48000,apad=whole_dur={TOTAL},asplit=3[voz][l1][l2]",
    ]
    et = ""
    for k, (c, n, t, db) in enumerate(EF, 3):
        ent += ["-i", c / f"{n}.wav"]
        ms = int(max(0, t) * 1000)
        fil.append(f"[{k}:a]{fmt},volume={db}dB,adelay={ms}|{ms}[e{k}]")
        et += f"[e{k}]"
    fil += [
        et + f"amix=inputs={len(EF)}:normalize=0,apad=whole_dur={TOTAL}[fx]",
        "[mus][l1]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=350[m2]",
        "[fx][l2]sidechaincompress=threshold=0.08:ratio=1.8:attack=15:release=200[f2]",
        f"[m2][f2][voz]amix=inputs=3:normalize=0,loudnorm=I=-16:TP=-2:LRA=11,atrim=0:{TOTAL}[a]",
    ]
    m.cr.run(
        *ent, "-filter_complex", ";".join(fil),
        "-map", "0:v", "-map", "[a]",
        "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
        "-t", TOTAL, salida,
    )


if __name__ == "__main__":
    mezclar(OUT / "v6_mudo.mp4", OUT / "v6_audio.mp4")
    fin = m.cr.TMP / "cierre_puerta.mp4"  # cierre L2 oficial «Registra tu tienda hoy»
    m.cr.unir(OUT / "v6_audio.mp4", TOTAL, fin, OUT / "v6_final.mp4", canales=2)
    print("listo", OUT / "v6_final.mp4")
