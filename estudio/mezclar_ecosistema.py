"""Mezcla del video del ecosistema (21-dic-2026) y unión con el video mudo.
Voz de Repuestín (narr_clon.wav) + música propia sintetizada (baja sola bajo la voz) + whoosh en cada cambio
+ audio del cierre L2 aprobado (motor y lema de El Faraon), que reemplaza el lema dicho por Repuestín.
python -I estudio/mezclar_ecosistema.py <video_mudo> <salida_mp4>
"""
import json, subprocess, sys

R = 'C:/ProyectoRepuestop/Planificador_marketing'
FF = 'C:/ffmpeg/ffmpeg'
D = json.load(open(f'{R}/estudio/src/eco_datos.json', encoding='utf-8'))
VOZ = 'C:/voz/ecosistema/narr_clon.wav'
MUSICA = f'{R}/capturas-tmp/video/musica_alegre.wav'
WHOOSH = f'{R}/capturas-tmp/video/whoosh.wav'
CIERRE = f'{R}/estudio/public/cierre_L2.mp4'
mudo, salida = sys.argv[1], sys.argv[2]
TOTAL = D['total']

E = D['escenas']
ORDEN = ['gancho', 'intro', 'patente', 'encargos', 'compra', 'fallas', 'garage', 'comunidad', 'tiendas', 'talleres', 'automotoras', 'empresas', 'cierre']
tarj = {t['escena']: t for t in D['tarjetas']}
inicio = {e: (tarj[e]['fin'] if e in tarj else E[e]['ini'] - 0.35) for e in ORDEN[1:]}
cambios = sorted([t['ini'] for t in D['tarjetas']] + [inicio[e] for e in ORDEN[1:] if e not in tarj])
t_cierre = inicio['cierre']
lema = [f for f in D['frases'] if f['escena'] == 'cierre'][0]

entradas = ['-i', VOZ, '-stream_loop', '-1', '-i', MUSICA, '-i', CIERRE] + sum((['-i', WHOOSH] for _ in cambios), [])
n0 = 3
fil = [
    f"[0:a]aresample=48000,volume=enable='between(t,{lema['ini'] - 0.05},{lema['fin'] + 0.3})':volume=0,apad=whole_dur={TOTAL},asplit=2[voz][llave]",
    f"[1:a]aresample=48000,atrim=0:{TOTAL},volume=0.30,afade=t=in:d=1.5,afade=t=out:st={TOTAL - 3.5}:d=3.5[mus0]",
    "[mus0][llave]sidechaincompress=threshold=0.03:ratio=5:attack=40:release=450[mus]",
    f"[2:a]aresample=48000,volume=1.0,adelay={int(t_cierre * 1000)}|{int(t_cierre * 1000)}[cie]",
]
w = []
for k, t in enumerate(cambios):
    fil.append(f"[{n0 + k}:a]aresample=48000,volume=0.35,adelay={int((t - 0.15) * 1000)}|{int((t - 0.15) * 1000)}[w{k}]")
    w.append(f'[w{k}]')
fil.append(f"[voz][mus][cie]{''.join(w)}amix=inputs={3 + len(w)}:normalize=0:duration=first,loudnorm=I=-16:TP=-1.5:LRA=11,atrim=0:{TOTAL}[a]")
# las entradas de audio empiezan en 1 (la 0 es el video mudo): se renumeran
filtro = ';'.join(fil)
for k in range(n0 + len(cambios) - 1, -1, -1):
    filtro = filtro.replace(f'[{k}:a]', f'[{k + 1}:a]')
cmd = [FF, '-y', '-loglevel', 'error', '-i', mudo] + entradas + ['-filter_complex', filtro, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', salida]
subprocess.run(cmd, check=True)
print('listo', salida, 'cambios', len(cambios), 'cierre', round(t_cierre, 2))
