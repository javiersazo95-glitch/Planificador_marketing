"""Silueta de Chile continental (Natural Earth 1:50m, dominio público) -> src/chile.json (trazo SVG y ciudades).
Uso (desde estudio/): python -I mapa_chile.py <geojson de países>"""
import json, math, sys
d = json.load(open(sys.argv[1], encoding="utf-8"))
g = next(f for f in d["features"] if f["properties"].get("ADM0_A3") == "CHL")["geometry"]["coordinates"]
ALTO, LAT0, LAT1, ANCHA = 1000, -17.4, -56.0, 1.35          # ANCHA: se ensancha un poco para que se lea en el celular
merc = lambda la: math.log(math.tan(math.pi / 4 + math.radians(la) / 2))
K = ALTO / (merc(LAT0) - merc(LAT1))
xy = lambda lo, la: (round((math.radians(lo + 75.8)) * K * ANCHA, 1), round((merc(LAT0) - merc(la)) * K, 1))
tr = []
for pol in g:
    an = pol[0]
    if min(p[0] for p in an) < -80:
        continue
    pts = [xy(*p) for p in an]
    if max(p[0] for p in pts) - min(p[0] for p in pts) > 5:
        tr.append("M" + " L".join(f"{x} {y}" for x, y in pts) + " Z")
c = {"Arica": (-70.3, -18.48), "Antofagasta": (-70.4, -23.65), "La Serena": (-71.25, -29.9), "Santiago": (-70.65, -33.45), "Concepción": (-73.05, -36.83),
     "Temuco": (-72.6, -38.74), "Puerto Montt": (-72.94, -41.47), "Coyhaique": (-72.07, -45.57), "Punta Arenas": (-70.92, -53.16)}
json.dump({"d": " ".join(tr), "ciudades": {k: xy(*v) for k, v in c.items()}}, open("src/chile.json", "w", encoding="utf-8"), ensure_ascii=False)
print(len(tr), {k: xy(*v) for k, v in c.items()})
