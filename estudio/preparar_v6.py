"""Voces provisorias locales del reel v6 «Dos tiendas, segunda puerta y carga asistida» (18-dic-2026).

Genera todas las frases con edge-tts (voces chilenas locales, cero consumo de créditos de ElevenLabs)
y arma public/voz_v6/narracion.wav + src/v6_datos.json (tiempos por palabra, escenas, subtítulos y boca).
Cuando el guion esté validado, basta reemplazar los MP3 en public/voz_v6/ con las tomas de ElevenLabs
(manteniendo los mismos nombres de archivo) o ajustar este script.

Uso (desde estudio/):  python -I preparar_v6.py
"""
import asyncio
import json
import subprocess
import wave
from pathlib import Path

import edge_tts
import numpy as np

AQUI = Path(__file__).resolve().parent
V = AQUI / "public" / "voz_v6"
V.mkdir(parents=True, exist_ok=True)
SR, FPS = 48000, 30

# Voces chilenas locales (diferenciadas por timbre/ritmo/tono)
VOCES = {
    "rep":    {"voice": "es-CL-LorenzoNeural",  "rate": "+8%",  "pitch": "+18Hz"},  # Repuestín (alegre y ágil)
    "luis":   {"voice": "es-CL-LorenzoNeural",  "rate": "-4%",  "pitch": "-16Hz"},  # Don Luis (más grave/pausado)
    "carmen": {"voice": "es-CL-CatalinaNeural", "rate": "+4%",  "pitch": "+0Hz"},   # Doña Carmen (cálida y segura)
}

# (id, escena, quién, texto_tts [Repuestop para buena pronunciación], texto_pantalla, pausa_antes_seg)
# REGLA: cero precios ni menciones a «gratis» o «$50.000».
LINEAS = [
    ("01_calle", "calle", "rep",
     "En la misma calle hay dos tiendas de repuestos: la de don Luis y la de doña Carmen. Venden lo mismo.",
     "En la misma calle hay dos tiendas de repuestos: la de don Luis y la de doña Carmen. Venden lo mismo.",
     0.45),
    ("02_carmen", "carmen", "rep",
     "Pero Carmen vende mucho más, porque además de su local tiene una segunda puerta: Repuestop.",
     "Pero Carmen vende mucho más, porque además de su local tiene una segunda puerta: RepuesTop.",
     0.40),
    ("03_ventas", "ventas", "carmen",
     "Así me llegan pedidos pagados por internet, de todo Chile.",
     "Así me llegan pedidos pagados por internet, de todo Chile.",
     0.35),
    ("04_cierra", "cierra", "rep",
     "Don Luis solo esperó a que alguien entrara. Sin suficientes ventas, tuvo que bajar la cortina y cerrar.",
     "Don Luis solo esperó a que alguien entrara. Sin suficientes ventas, tuvo que bajar la cortina y cerrar.",
     0.45),
    ("05_busqueda", "busqueda", "rep",
     "En Repuestop, el cliente pone la patente de su auto y ve solo los repuestos que le sirven. Si tú los tienes, apareces ahí.",
     "En RepuesTop, el cliente pone la patente de su auto y ve solo los repuestos que le sirven. Si tú los tienes, apareces ahí.",
     0.45),
    ("06_duda", "duda", "luis",
     "Pero doña Carmen, yo no tengo tiempo para subir todo mi inventario.",
     "Pero doña Carmen… yo no tengo tiempo para subir todo mi inventario.",
     0.45),
    ("07_carga", "carga", "carmen",
     "No tiene que subir nada, don Luis. Solo le pasa su inventario a Repuestop, y ellos hacen todo por usted. Usted solo se dedica a vender.",
     "No tiene que subir nada, don Luis. Solo le pasa su inventario a RepuesTop, y ellos hacen todo por usted. ¡Usted solo se dedica a vender!",
     0.35),
    ("08_reabre", "reabre", "luis",
     "Ahora sí. Gracias a las ventas de Repuestop, mi local sigue abierto y vendiendo.",
     "¡Ahora sí! Gracias a las ventas de RepuesTop, mi local sigue abierto y vendiendo.",
     0.65),
    ("09_final", "final", "rep",
     "Repuestop está en la web y en la app: descárgala en Google Play. Registra tu tienda en repuestop punto ce ele.",
     "RepuesTop está en la web y en la app: descárgala en Google Play. Registra tu tienda en repuestop.cl",
     0.55),
]


async def sintetizar(nombre, cfg, texto):
    mp3 = V / f"{nombre}.mp3"
    meta = V / f"{nombre}.json"
    comm = edge_tts.Communicate(
        texto,
        voice=cfg["voice"],
        rate=cfg["rate"],
        pitch=cfg["pitch"],
        boundary="WordBoundary",
    )
    palabras = []
    with open(mp3, "wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                ini = chunk["offset"] / 10_000_000
                dur = chunk["duration"] / 10_000_000
                palabras.append([chunk["text"], round(ini, 3), round(ini + dur, 3)])
    meta.write_text(json.dumps(palabras, ensure_ascii=False), encoding="utf-8")
    return mp3, palabras


def leer_audio(mp3):
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(mp3), "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"],
        capture_output=True, check=True,
    ).stdout
    x = np.frombuffer(raw, np.int16).astype(float)
    # recortar silencios largos de los extremos conservando 0.06s de aire
    mask = np.abs(x) > 350
    if not mask.any():
        return x, 0.0
    pad = int(0.06 * SR)
    i0 = max(0, int(np.argmax(mask)) - pad)
    i1 = min(len(x), len(x) - int(np.argmax(mask[::-1])) + pad)
    seg = x[i0:i1].copy()
    rms = np.sqrt(np.mean(seg[np.abs(seg) > 500] ** 2)) if (np.abs(seg) > 500).any() else 1.0
    seg = seg / rms * 4600
    f = min(int(0.012 * SR), len(seg) // 4)
    if f > 0:
        seg[:f] *= np.linspace(0, 1, f)
        seg[-f:] *= np.linspace(1, 0, f)
    return seg, i0 / SR


def alinear_vis(texto_pantalla, palabras_tts):
    """Alinea las palabras visibles (con signos ¿¡… y «RepuesTop») con los tiempos de WordBoundary."""
    vis = texto_pantalla.split()
    n_t = len(palabras_tts)
    n_v = len(vis)
    if n_v == n_t:
        return [[v, w[1], w[2]] for v, w in zip(vis, palabras_tts)]
    # Si TTS separó «repuestop punto ce ele» (4 tokens) vs «repuestop.cl» (1 token)
    if "repuestop.cl" in vis and n_t >= 4 and "ele" in palabras_tts[-1][0].lower():
        idx_r = vis.index("repuestop.cl")
        if idx_r == n_v - 1 and n_t - n_v == 3:
            res = [[v, w[1], w[2]] for v, w in zip(vis[:-1], palabras_tts[:-4])]
            res.append(["repuestop.cl", palabras_tts[-4][1], palabras_tts[-1][2]])
            return res
    # Respaldo proporcional seguro
    ini_g, fin_g = palabras_tts[0][1], palabras_tts[-1][2]
    pesos = [max(1, len(w)) for w in vis]
    tot = sum(pesos)
    acc = ini_g
    res = []
    for v, p in zip(vis, pesos):
        d = (fin_g - ini_g) * (p / tot)
        res.append([v, round(acc, 2), round(acc + d, 2)])
        acc += d
    return res


async def main():
    pista, frases, escenas = [], [], {}
    t = 0.0
    for lid, esc, quien, txt_tts, txt_vis, pausa in LINEAS:
        mp3 = V / f"{lid}.mp3"
        meta = V / f"{lid}.json"
        if not mp3.exists() or not meta.exists():
            await sintetizar(lid, VOCES[quien], txt_tts)
        pal_raw = json.loads(meta.read_text(encoding="utf-8"))
        seg, offset_trim = leer_audio(mp3)
        dur = len(seg) / SR
        if esc not in escenas:
            escenas[esc] = round(t, 2)
        if pausa > 0:
            pista.append(np.zeros(int(pausa * SR)))
            t += pausa
        # Ajustar tiempos al recorte inicial y al inicio real en la pista
        pal_aj = [[w[0], round(max(0.0, w[1] - offset_trim) + t, 2), round(max(0.0, w[2] - offset_trim) + t, 2)] for w in pal_raw]
        vis_pal = alinear_vis(txt_vis, pal_aj)
        frases.append({
            "id": lid,
            "escena": esc,
            "quien": quien,
            "ini": round(t, 2),
            "fin": round(t + dur, 2),
            "pal": vis_pal,
        })
        pista.append(seg)
        t += dur
        print(f"{lid:12s} [{esc:8s}] {quien:6s} {t - dur:5.2f} -> {t:5.2f} ({dur:4.2f}s) | {len(vis_pal)} pal")

    pista.append(np.zeros(int(0.55 * SR)))
    nar = np.clip(np.concatenate(pista), -32000, 32000)
    with wave.open(str(V / "narracion.wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(nar.astype("<i2").tobytes())

    paso = SR // FPS
    e = np.array([np.sqrt(np.mean(nar[i:i + paso] ** 2)) for i in range(0, len(nar) - paso, paso)])
    ref = np.percentile(e[e > 100], 93) if (e > 100).any() else 1.0
    n = np.clip(e / ref, 0, 1)
    boca = [0 if v < 0.08 else round(float(v ** 0.6), 2) for v in n]
    habla = {
        q: [boca[k] if any(fr["quien"] == q and fr["ini"] <= k / FPS < fr["fin"] for fr in frases) else 0 for k in range(len(boca))]
        for q in ("luis", "carmen", "rep")
    }

    grupos = []
    for fr in frases:
        g = []
        for p in fr["pal"]:
            g.append(p)
            if p[0][-1] in ".,:?!…" or sum(len(q[0]) + 1 for q in g) >= 18:
                grupos.append({"quien": fr["quien"], "pal": g})
                g = []
        if g:
            grupos.append({"quien": fr["quien"], "pal": g})

    # Unir palabra suelta al grupo anterior si no cruza puntuación fuerte
    final_g = []
    for gr in grupos:
        if (
            final_g
            and final_g[-1]["quien"] == gr["quien"]
            and len(gr["pal"]) == 1
            and final_g[-1]["pal"][-1][0][-1] not in ".?!:"
            and sum(len(q[0]) + 1 for q in final_g[-1]["pal"] + gr["pal"]) <= 30
        ):
            final_g[-1]["pal"] += gr["pal"]
        else:
            final_g.append(gr)

    total = round(len(nar) / SR, 2)
    datos = {
        "escenas": escenas,
        "frases": frases,
        "grupos": final_g,
        "habla": habla,
        "total": total,
        "voz_tipo": "edge-tts local (provisoria)",
    }
    (AQUI / "src" / "v6_datos.json").write_text(json.dumps(datos, ensure_ascii=False), encoding="utf-8")
    print("\nEscenas:", escenas)
    print("Total narración:", total, "s")
    print("Subtítulos:", len(final_g), "grupos")


if __name__ == "__main__":
    asyncio.run(main())
