"""Video del ecosistema (21-dic-2026): une las frases de la voz, fija los tiempos de cada escena y la boca de Repuestín.
python -I estudio/preparar_ecosistema.py <carpeta_frases> <salida_wav>
Lee C:/voz/ecosistema/frases.tsv (escena<TAB>frase) y deja estudio/src/eco_datos.json.
"""
import sys, json, os, subprocess
import numpy as np, soundfile as sf

SR = 44100
FPS = 30
TSV = 'C:/voz/ecosistema/frases.tsv'
carpeta, salida = sys.argv[1], sys.argv[2]
FF = 'C:/ffmpeg/ffmpeg' if os.path.exists('C:/ffmpeg/ffmpeg.exe') else 'ffmpeg'

filas = [l.rstrip('\n').split('\t') for l in open(TSV, encoding='utf-8') if l.strip()]
# pausas: entre frases de una escena, entre escenas, y silencios fijos para las tarjetas de capítulo
PAUSA_FRASE, PAUSA_ESCENA = 0.42, 0.9
# respiro extra al terminar una escena larga, para que se vean las pantallas
DESPUES = {'gancho': 0.6, 'intro': 1.6, 'patente': 0.8, 'encargos': 0.8, 'compra': 0.6, 'fallas': 0.8, 'garage': 2.6, 'comunidad': 1.2, 'tiendas': 2.4, 'talleres': 2.2, 'automotoras': 1.8, 'empresas': 1.6}
TARJETA = {'patente': 2.0, 'tiendas': 2.0, 'talleres': 2.0, 'automotoras': 2.0}  # tarjeta antes de esa escena
ANTES = {'gancho': 0.6, 'intro': 0.5, 'cierre': 1.0}
COLA = 4.6  # el cierre L2 sigue con logo y motor


def leer(i):
    for ext in ('wav', 'mp3'):
        p = f'{carpeta}_fix/{i}.{ext}'
        if not os.path.exists(p):
            p = f'{carpeta}/{i}.{ext}'
        if os.path.exists(p):
            tmp = f'{carpeta}/_n{i}.wav'
            subprocess.run([FF, '-y', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', str(SR), tmp], check=True)
            d, _ = sf.read(tmp)
            os.remove(tmp)
            return d
    raise SystemExit(f'falta la frase {i}')


def recortar(d, umbral=0.012):
    a = np.abs(d)
    v = np.convolve(a, np.ones(441) / 441, 'same')
    idx = np.where(v > umbral)[0]
    if not len(idx):
        return d
    return d[max(0, idx[0] - 1300): min(len(d), idx[-1] + 2600)]


pedazos, frases, escenas, tarjetas = [], [], {}, []
t = 0.0
anterior = None
for i, (esc, texto) in enumerate(filas):
    if esc != anterior:
        if anterior in DESPUES:
            pedazos.append(np.zeros(int(DESPUES[anterior] * SR)))
            t += DESPUES[anterior]
        if esc in TARJETA:
            t += PAUSA_ESCENA
            tarjetas.append({'escena': esc, 'ini': round(t, 3), 'fin': round(t + TARJETA[esc], 3)})
            pedazos.append(np.zeros(int((PAUSA_ESCENA + TARJETA[esc]) * SR)))
            t += TARJETA[esc]
        else:
            p = ANTES.get(esc, PAUSA_ESCENA if anterior else 0)
            pedazos.append(np.zeros(int(p * SR)))
            t += p
        escenas[esc] = {'ini': round(t, 3)}
    elif anterior is not None:
        pedazos.append(np.zeros(int(PAUSA_FRASE * SR)))
        t += PAUSA_FRASE
    d = recortar(leer(i))
    frases.append({'escena': esc, 'texto': texto, 'ini': round(t, 3), 'fin': round(t + len(d) / SR, 3)})
    pedazos.append(d)
    t += len(d) / SR
    anterior = esc
    escenas[esc]['fin'] = round(t, 3)
pedazos.append(np.zeros(int(COLA * SR)))
voz = np.concatenate(pedazos)
voz = voz / (np.max(np.abs(voz)) + 1e-9) * 0.89
sf.write(salida, voz, SR)
total = len(voz) / SR

# boca: energía por cuadro, normalizada 0..1 (0 = callado)
n = int(total * FPS) + 1
habla = []
for k in range(n):
    s = voz[int(k / FPS * SR): int((k + 1) / FPS * SR)]
    habla.append(float(np.sqrt(np.mean(s ** 2))) if len(s) else 0.0)
habla = np.array(habla)
habla = np.clip(habla / (np.percentile(habla[habla > 0.01], 90) + 1e-9), 0, 1)
habla[habla < 0.12] = 0
datos = {'total': round(total, 3), 'frases': frases, 'escenas': escenas, 'tarjetas': tarjetas,
         'habla': [round(float(x), 2) for x in habla]}
json.dump(datos, open('C:/ProyectoRepuestop/Planificador_marketing/estudio/src/eco_datos.json', 'w', encoding='utf-8'), ensure_ascii=False)
print(f'total {total:.2f} s')
for e, v in escenas.items():
    print(f'{e:12s} {v["ini"]:7.2f} {v["fin"]:7.2f}')
