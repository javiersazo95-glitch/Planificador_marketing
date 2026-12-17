"""Opción B de Repuestín: la misma imagen de la app, con «RepuesTop» en vez de «RepuestoTop» en gorra y parche (elegida por el usuario el 17-dic).
-> public/repuestin_app/base_repuestop.png (la usa repuestin_app.py) y la comparación out/puerta/gorra_a_b.png. Uso (desde estudio/): python -I gorra_repuestin.py"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math
F='C:/Windows/Fonts/Montserrat-Bold.otf'
o=Image.open(r'C:\ProyectoRepuestop\Repuestop_Market\public\planes\repuestin-saluda.webp').convert('RGBA'); W0,H0=o.size
im=o.resize((W0*3,H0*3),Image.LANCZOS)
def cubrir(pts,color):
    m=Image.new('L',im.size,0); ImageDraw.Draw(m).polygon(pts,fill=255); m=m.filter(ImageFilter.GaussianBlur(2.5))
    im.paste(Image.new('RGBA',im.size,color),(0,0),m)
def texto(cx,cy,alto,ang):
    f=ImageFont.truetype(F,alto); a,b=f.getlength('Repues'),f.getlength('Top')
    t=Image.new('RGBA',(int(a+b)+40,alto*2),(59,74,94,0)); d=ImageDraw.Draw(t)
    d.text((20,alto//3),'Repues',font=f,fill=(59,66,82,255)); d.text((20+a,alto//3),'Top',font=f,fill=(21,84,190,255))
    t=t.rotate(ang,resample=Image.BICUBIC,expand=True).filter(ImageFilter.GaussianBlur(1.1)); im.alpha_composite(t,(int(cx-t.width/2),int(cy-t.height/2)))
X,Y=600,60
cubrir([(X+60,Y+266),(X+190,Y+240),(X+300,Y+240),(X+438,Y+211),(X+600,Y+203),(X+602,Y+276),(X+420,Y+300),(X+230,Y+338),(X+80,Y+348)],im.getpixel((X+60,Y+240)))
texto(X+322,Y+268,95,7.3)
X,Y=1280-660,1500
cubrir([(X+716,Y+156),(X+1034,Y+143),(X+1034,Y+196),(X+716,Y+212)],im.getpixel((X+712,Y+130)))
texto(X+874,Y+174,55,2.4)
im.resize((W0,H0),Image.LANCZOS).save('public/repuestin_app/base_repuestop.png')
def med(i):
    b=Image.new('RGBA',(700,740),(15,78,194,255)); b.alpha_composite(i,(21,30)); return b
c=Image.new('RGB',(1440,830),'white'); c.paste(med(o).convert('RGB'),(10,80)); c.paste(med(Image.open('public/repuestin_app/base_repuestop.png')).convert('RGB'),(730,80))
d=ImageDraw.Draw(c); f=ImageFont.truetype(F,44); d.text((30,14),'A · Original: RepuestoTop',font=f,fill='#1B2440'); d.text((750,14),'B · Corregido: RepuesTop',font=f,fill='#0F4EC2'); c.save('out/puerta/gorra_a_b.png')
