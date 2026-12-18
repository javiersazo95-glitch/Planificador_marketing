"""Mezcla y cierre L2 del reel de tiendas v4 «Don Luis y doña Carmen» (17-dic).
Render:  npx remotion render src/reel_v4.jsx ReelV4 out/v4/v4_mudo.mp4 --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe" --gl=angle --concurrency=4 --timeout=120000 --crf=16 --muted
Uso (desde estudio/):  python -I preparar_v4.py  y  python -I mezclar_v4.py
"""
import json, sys
from pathlib import Path
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import mezclar_puerta as m  # noqa: E402  (rutas, música, run y cierre L2)

OUT = AQUI / "out" / "v4"
D = json.loads((AQUI / "src/v4_datos.json").read_text(encoding="utf-8"))
TOTAL = round(D["total"] + 0.05, 2)
T = {"carmen": 5.25, "ventas": 11.9, "busqueda": 18.1, "sumo": 28.15, "mes": 34.25, "final": 37.95}
dice = lambda n, w, k=0: [p for p in D["frases"][n]["pal"] if p[0].lower().strip("¿¡,.:?!…") == w][k][1]
S, P = m.SFX, m.PROPIO
t_int = dice(2, "internet") - 0.9
EF = [(S, "pop", 0.05, -12), (S, "corte", T["carmen"] - 0.12, -15), (S, "vibrar", T["carmen"] + 0.05, -9), (P, "campanilla", T["carmen"] + 0.1, -12),
      (S, "corte", T["ventas"] - 0.12, -15), (S, "deslizar", T["ventas"] + 0.05, -12), (S, "clic", t_int - 0.25, -10)]
EF += [(S, "ding", t_int + k * 0.42, -15 - k * 0.6) for k in range(10)]
tP, tM, tPub = dice(3, "patente"), dice(3, "muestra"), dice(3, "publicados")
EF += [(S, "corte", T["busqueda"] - 0.12, -15), (S, "deslizar", T["busqueda"] + 0.35, -12), (S, "pop", tP - 0.55, -12), *[(S, "tecla", tP - 0.3 + k * 0.13, -15) for k in range(5)],
       (S, "clic", tP + 0.55, -10), (S, "pop", tM - 0.75, -12), (S, "sello", tM + 0.4, -12), (S, "pop", tPub - 0.6, -12), (S, "ding", tPub - 0.05, -13)]
tEx, tLi = dice(5, "suba") - 0.15, dice(6, "listo") - 0.35
EF += [(S, "corte", T["sumo"] - 0.12, -15), (S, "deslizar", tEx, -11), (S, "sello", tLi + 0.1, -11),
       (S, "corte", T["mes"] - 0.12, -15), (S, "pop", T["mes"] + 0.05, -12), *[(S, "papel", T["mes"] + x, -12) for x in (0.4, 0.65, 0.9)], *[(S, "ding", T["mes"] + 0.9 + k * 0.55, -13) for k in range(3)],
       (S, "corte", T["final"] - 0.12, -15), (S, "deslizar", dice(8, "app") - 0.6, -12), (S, "pop", dice(8, "google") - 0.3, -10), (S, "sello", dice(8, "registra") - 0.1, -12)]


def mezclar(video, salida):
    fmt = "aformat=sample_rates=48000:channel_layouts=stereo"
    ent = ["-i", video, "-i", m.MUSICA, "-i", AQUI / "public/voz_v4/narracion.wav"]
    fil = [f"[1:a]atrim=0:{TOTAL},asetpts=PTS-STARTPTS,{fmt},volume=-19dB,afade=t=in:d=0.3,afade=t=out:st={TOTAL - 0.9}:d=0.9[mus]",
           f"[2:a]{fmt},loudnorm=I=-17:TP=-2:LRA=7,aresample=48000,apad=whole_dur={TOTAL},asplit=3[voz][l1][l2]"]
    et = ""
    for k, (c, n, t, db) in enumerate(EF, 3):
        ent += ["-i", c / f"{n}.wav"]; ms = int(max(0, t) * 1000)
        fil.append(f"[{k}:a]{fmt},volume={db}dB,adelay={ms}|{ms}[e{k}]"); et += f"[e{k}]"
    fil += [et + f"amix=inputs={len(EF)}:normalize=0,apad=whole_dur={TOTAL}[fx]", "[mus][l1]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=350[m2]",
            "[fx][l2]sidechaincompress=threshold=0.08:ratio=1.8:attack=15:release=200[f2]", f"[m2][f2][voz]amix=inputs=3:normalize=0,loudnorm=I=-16:TP=-2:LRA=11,atrim=0:{TOTAL}[a]"]
    m.cr.run(*ent, "-filter_complex", ";".join(fil), "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-t", TOTAL, salida)


if __name__ == "__main__":
    mezclar(OUT / "v4_mudo.mp4", OUT / "v4_audio.mp4")
    fin = m.cr.TMP / "cierre_puerta.mp4"            # cierre L2 «Registra tu tienda hoy» (ya generado por mezclar_puerta.py)
    m.cr.unir(OUT / "v4_audio.mp4", TOTAL, fin, OUT / "v4_final.mp4", canales=2)
    print("listo", OUT / "v4_final.mp4")
