"""Mezcla de sonido y cierre L2 del reel animado de talleres «Mecánico: ¿te encuentran?».

Video mudo de Remotion (out/tiendas/talleres_mudo.mp4) + música + efectos + voz (Cristian Cornejo, ElevenLabs)
-> out/tiendas/talleres_audio.mp4 -> cierre L2 oficial con la línea para talleres -> out/tiendas/talleres_final.mp4

Las voces van en public/voz_talleres/l1..l10.mp3. Los inicios = VOZ_TALLER de src/reel_talleres_b.jsx.
Uso (desde estudio/):  python -I sonido_gancho_talleres.py  y  python -I mezclar_talleres.py
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import mezclar_tiendas as base  # noqa: E402  (misma música, mezcla y cierre que el reel de tiendas)

base.VOZ_DIR = base.AQUI / "public" / "voz_talleres"
base.TOTAL = 40.4                                  # = TK.total
base.VOZ_INICIOS = [0.85, 3.8, 7.3, 10.8, 14.8, 19.6, 23.6, 27.0, 32.0, 36.6]  # = VOZ_TALLER
base.LINEA_CIERRE = "Registro gratis para talleres"
base.CANALES = "stereo"                            # el auto del gancho cruza de izquierda a derecha
base.PISTAS = [(base.AQUI / "public" / "sfx_talleres" / "auto_gancho.wav", 0.0, -2)]  # sonido_gancho_talleres.py

# (efecto, segundo, dB)
base.EFECTOS = [
    # gancho: el auto va aparte (pista estéreo); globo «¡Aquí!», idea y logo
    ("pop", 0.73, -14), ("ding", 3.65, -9), ("pop", 4.35, -7),
    # registro y servicios
    ("zoom", 7.05, -13), ("sello", 7.7, -12), ("deslizar", 8.6, -15), ("sello", 9.45, -12),
    # perfil para compartir
    ("deslizar", 10.65, -14), ("deslizar", 11.7, -14), ("pop", 13.0, -10), ("pop", 13.2, -10), ("pop", 13.4, -10),
    ("sello", 13.65, -12),
    # falla y diagnóstico
    ("zoom", 14.55, -13), ("pop", 15.3, -9), ("deslizar", 16.35, -13), ("clic", 17.65, -8), ("enviado", 17.95, -10),
    # cita
    ("zoom_salida", 19.35, -13), ("vibrar", 19.5, -10), ("ding", 19.55, -11), ("clic", 20.65, -9),
    ("plumon", 20.95, -14), ("pop", 21.55, -13), ("pop", 21.85, -13), ("pop", 22.15, -13), ("pop", 22.45, -13),
    # compra de repuestos
    ("zoom", 23.35, -13), ("deslizar", 25.35, -15), ("sello", 25.65, -11),
    # precio y primer mes gratis
    ("deslizar", 26.8, -13), ("pop", 27.45, -12), ("pop", 27.9, -12), ("pop", 28.4, -12),
    ("sello", 29.85, -9), ("sting", 29.95, -18),
    # otro mes gratis
    ("deslizar", 31.8, -13), ("pop", 32.15, -11), ("ding", 33.85, -11), ("ding", 34.9, -11), ("sting", 35.0, -18),
    # cierre del taller
    ("zoom_salida", 36.35, -14), ("pop", 38.1, -8), ("pop", 38.6, -9),
]


def cierre(reel, salida):
    sys.path.insert(0, str(base.SKILL / "scripts" / "diseno"))
    import cierre_reels as cr
    cr.TMP.mkdir(parents=True, exist_ok=True)
    mudo = cr.TMP / "anim_talleres_registro.mp4"
    cr.video_cierre(base.LINEA_CIERRE, 5.6, mudo, con_capas=True)
    final = cr.TMP / "cierre_talleres_registro.mp4"
    cr.audio_cierre(mudo, [], 2.75, 5.6, final)
    cr.unir(reel, base.TOTAL, final, salida, canales=2)


if __name__ == "__main__":
    con_audio = base.OUT / "talleres_audio.mp4"
    base.mezclar(base.OUT / "talleres_mudo.mp4", con_audio)
    cierre(con_audio, base.OUT / "talleres_final.mp4")
    print("listo:", base.OUT / "talleres_final.mp4")
