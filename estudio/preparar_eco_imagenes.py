"""Imágenes del video del ecosistema (21-dic-2026): recorta, tapa datos y copia a estudio/public/eco/.
- App (Redmi 1080x2340): sin barra de estado (íconos de otras apps) ni barra de navegación.
- Patentes del auto de prueba: se reemplazan por «AB·CD·12» (formato imposible: lleva vocales).
- Web: recortes de páginas completas sin precios de planes ni cifras de la plataforma.
python -I estudio/preparar_eco_imagenes.py
"""
import os, shutil
from PIL import Image, ImageDraw, ImageFont, ImageFilter

R = 'C:/ProyectoRepuestop/Planificador_marketing'
CAP = f'{R}/contenido/2026-12-21-video-ecosistema/capturas'
OUT = f'{R}/estudio/public/eco'
os.makedirs(OUT, exist_ok=True)
F = lambda t, s: ImageFont.truetype(f'{R}/estudio/public/fuentes/PJS-{t}.ttf', s)
ARRIBA, ABAJO = 112, 2205  # sin barra de estado ni navegación


def tapa(im, caja, texto=None, fondo=None, color='#1B2440', tam=None, peso=700, borde=None, radio=12):
    """Cubre una zona: con texto nuevo (fondo del color medido) o desenfocada."""
    x1, y1, x2, y2 = caja
    d = ImageDraw.Draw(im)
    if texto is None:
        zona = im.crop(caja).filter(ImageFilter.GaussianBlur(14))
        im.paste(zona, caja)
        return
    fondo = fondo or im.getpixel((x1 + 3, y1 + 3))
    d.rounded_rectangle(caja, radio, fill=fondo, outline=borde, width=5 if borde else 0)
    f = F(peso, tam or int((y2 - y1) * 0.62))
    w = d.textlength(texto, font=f)
    d.text(((x1 + x2 - w) / 2, (y1 + y2) / 2), texto, font=f, fill=color, anchor='lm')


def app(nombre, salida, tapas=()):
    im = Image.open(f'{CAP}/app/{nombre}.png').convert('RGB')
    for t in tapas:
        t(im)
    im.crop((0, ARRIBA, 1080, ABAJO)).save(f'{OUT}/{salida}.png')


def placa(caja, borde='#1B2440'):
    return lambda im: tapa(im, caja, 'AB·CD·12', fondo='#FFFFFF', borde=borde, tam=int((caja[3] - caja[1]) * 0.5), peso=700)


def texto_en(caja, texto, color, tam, peso=600):
    return lambda im: tapa(im, caja, None) if texto is None else _txt(im, caja, texto, color, tam, peso)


def _txt(im, caja, texto, color, tam, peso):
    fondo = im.getpixel((caja[0] - 6, caja[1] + 4))
    d = ImageDraw.Draw(im)
    d.rectangle(caja, fill=fondo)
    d.text((caja[0], (caja[1] + caja[3]) / 2), texto, font=F(peso, tam), fill=color, anchor='lm')


# ---------- app ----------
app('01_inicio_comprador', 'app_inicio', [texto_en((444, 520, 790, 570), 'JAC JS2 · AB·CD·12', '#5B6474', 34, 600)])
app('02_garage_auto', 'app_garage', [placa((88, 572, 378, 658))])
app('03_garage_funciones', 'app_funciones')
app('04_inspeccion_a', 'app_inspeccion')
app('05_historial_a', 'app_historial', [texto_en((44, 798, 470, 846), 'ABCD12 • 2022', '#5B6474', 34, 600)])
app('06_documentos_a', 'app_documentos', [placa((350, 958, 658, 1046))])
app('07_repuestin_a', 'app_repuestin')
app('08_vender_b', 'app_vender')
app('12_viaje_destino', 'app_viaje_rutas')
app('13_viaje_resumen_b', 'app_viaje_resumen')
app('13_viaje_resumen_c', 'app_viaje_camino')
app('14_fallas_a', 'app_fallas')
app('15_repuestos_a', 'app_repuestos')
app('16_encargar_a', 'app_encargar')
app('16_encargar_b', 'app_encargos')
app('17_comunidad_a', 'app_comunidad')

# ---------- web (celular 1170 de ancho; escritorio 2880) ----------
W = f'{CAP}/web'
RC = f'{W}/recorridos'
copias = {
    f'{RC}/patente_celular_01_patente_escrita.png': 'web_patente_escrita',
    f'{RC}/patente_celular_02_resultado.png': 'web_patente_auto',
    f'{RC}/patente_escritorio_04_ficha.png': 'web_ficha',
    f'{W}/celular_fallas-12.png': 'web_falla12',
    f'{W}/celular_comunidad-vehiculos.png': 'web_vehiculos',
    f'{W}/celular_comunidad-concursos.png': 'web_concursos',
    f'{W}/escritorio_inicio.png': 'web_inicio',
    f'{W}/escritorio_subastas.png': 'web_encargar',
    f'{W}/escritorio_comunidad.png': 'web_comunidad',
    f'{W}/escritorio_beneficios-automotoras.png': 'web_automotoras',
}
for src, dst in copias.items():
    shutil.copy(src, f'{OUT}/{dst}.png')

# Ficha: el código de prueba de la tienda se cambia por uno de mesón
im = Image.open(f'{OUT}/web_ficha.png').convert('RGB')
im.save(f'{OUT}/web_ficha.png')

# Páginas completas: solo la parte de arriba (sin precios de planes)
def recorte(src, dst, caja):
    Image.open(src).convert('RGB').crop(caja).save(f'{OUT}/{dst}.png')

recorte(f'{RC}/paginas_escritorio_01_tiendas-1-mabe-repuestos.png', 'web_tienda_arriba', (0, 0, 2880, 1620))
recorte(f'{RC}/paginas_escritorio_01_tiendas-1-mabe-repuestos.png', 'web_tienda_promos', (0, 1500, 2880, 3120))
recorte(f'{RC}/paginas_escritorio_02_talleres-9-mecanica-tres-bujias.png', 'web_taller_arriba', (0, 0, 2880, 1620))
recorte(f'{RC}/paginas_escritorio_02_talleres-9-mecanica-tres-bujias.png', 'web_taller_servicios', (0, 1180, 2880, 2800))
auto = Image.open(f'{RC}/paginas_escritorio_03_beneficios-automotoras.png')
print('automotoras', auto.size)
recorte(f'{RC}/paginas_escritorio_03_beneficios-automotoras.png', 'web_automotoras_funciones', (0, 3780, 2880, 5400))
print('listo', len(os.listdir(OUT)), 'imágenes')
