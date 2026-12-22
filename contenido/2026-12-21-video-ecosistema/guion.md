# Video «Así funciona RepuesTop» — el ecosistema completo en 3 minutos

**Fecha:** 21-dic-2026 · **Estado:** guion para aprobar · **Narra:** Repuestín
**Decisiones del usuario (21-dic):** mostrar todo, incluido lo que aún está en pruebas, y **difundir recién cuando el Garage, el
viaje, la Comunidad y las automotoras estén publicados**. La prueba va con una voz que no gasta créditos. A las empresas se les
invita a conversar sin nombrar marcas. Sin precios de planes.

## Ficha
| | |
|---|---|
| **Objetivo** | Que quien no conoce RepuesTop entienda en 3 minutos qué es, para quién sirve y qué puede hacer, y entre a repuestop.cl o baje la app. |
| **Público (uno)** | La persona que nunca ha oído de RepuesTop. Es un conductor común, pero también puede ser un inversionista, un dueño de tienda o un gerente. Por eso el video va de lo simple (tu auto) a lo grande (el ecosistema). |
| **Usos** | Video principal de YouTube y Facebook, portada del sitio, reuniones con inversionistas, empresas, gremios, tiendas, talleres y automotoras. De aquí salen después cortes verticales por perfil. |
| **Red y formato** | YouTube y Facebook · horizontal 16:9, 1920×1080 · con subtítulos pegados. |
| **Duración** | 3:02 (cierre incluido). |
| **Dolores** | C-2 (recorrer tiendas), C-1 (repuesto equivocado), S-1 (auto parado esperando la pieza), T-1 (cotizaciones perdidas). |
| **Estructura** | Gancho → Repuestín presenta → 4 capítulos (Conductores, Tiendas, Talleres, Automotoras) → todo conectado → invitación a empresas → cierre L2. Cada capítulo parte con una tarjeta de 1 s con su número y nombre, para que en una reunión se pueda saltar al que interesa. |

## Guion por escenas

| Tiempo | Visual | Texto en pantalla | Voz de Repuestín | Material |
|---|---|---|---|---|
| **0:00–0:09** · Gancho | Tres viñetas animadas que se cortan rápido: Seba con el capó abierto y el teléfono en la oreja; doña Carmen con el teléfono del mesón sonando y un cuaderno; Don Lucho con un auto en el elevador, mirando el reloj. Al final, las tres viñetas quedan lado a lado y las une una línea punteada que no llega. | «¿Se echó a perder el auto?» → «Una tienda… otra… el taller…» | «Se te echó a perder el auto. Llamas a una tienda, a otra, al taller… y cada uno anda por su lado.» | Elenco aprobado (`estudio/src/comic/`), estilo profesional `pro.jsx`. Aviso «Recreación». |
| **0:09–0:22** · Presentación | Entra Repuestín (diseño de la app, gorra «RepuesTop») y saluda. La línea punteada se completa: al centro el logo; alrededor, cuatro íconos: Conductores, Tiendas, Talleres, Automotoras. Abajo aparecen un navegador y un celular con el inicio de RepuesTop. | «Conductores · Tiendas · Talleres · Automotoras» / «En la web y en la app» | «¡Hola! Soy Repuestín. Te presento Repuestop: el lugar donde conductores, tiendas de repuestos, talleres y automotoras de todo Chile se encuentran. En la web y en la app.» | `repuestin_app/base_repuestop.png` con boca animada (`repuestin_app.jsx`). Captura del inicio web y de la app. |
| **0:22** | Tarjeta de capítulo. | «1 · Conductores» | — | Tarjeta de marca. |
| **0:22–0:32** · Patente | Celular: se escribe una patente ficticia, aparece «Repuestos compatibles con tu auto» y la lista de varias tiendas con precio. Zoom suave al precio de dos tiendas. | «Pon tu patente» / «Compara tiendas en un solo lugar» | «Si manejas, partes con tu patente. Ves los repuestos que le sirven a tu auto y comparas varias tiendas en un solo lugar.» | Grabación en dev: búsqueda por patente y resultados (patente `ABCD11` o una imposible). |
| **0:32–0:42** · Repuestín y encargos | Chat con Repuestín: «Necesito el radiador de mi auto» → «Le escribí a 3 casas de repuestos». Corte a un encargo publicado con dos ofertas de tiendas. | «¿No lo encuentras? Pregúntale a Repuestín» / «Encargos: las tiendas te ofertan» | «¿No lo encuentras? Me preguntas a mí y le escribo a las tiendas por ti. O publicas un encargo y las tiendas te mandan sus ofertas.» | App: chat de Repuestín. Web o app: detalle de encargo con ofertas. |
| **0:42–0:51** · Comprar con confianza | Chat con la tienda con una cotización; pantalla de pago con Flow; código de retiro de 6 dígitos (tapado a la mitad). | «Pagas seguro con Flow» / «Retiras con tu código» | «Conversas con la tienda, pagas seguro con Flow y retiras con tu código. Y si algo sale mal, te ayudamos con la mediación.» | Dev: chat de cotización, checkout y detalle de pedido con código. |
| **0:51–1:00** · Fallas | Formulario «Registrar falla» → la falla con el diagnóstico de un taller («Falla de encendido: bujías gastadas o bobina fallando») → «Agendar hora». | «Cuenta qué le pasa a tu auto» / «Los talleres te responden» | «¿Tu auto suena raro? Cuentas la falla, los talleres te responden con un diagnóstico y agendas tu hora ahí mismo.» | Dev: `/fallas/12` (Toyota Yaris, diagnóstico de Mecánica Tres Bujías) y la cita. |
| **1:00–1:26** · Garage y viaje | Celular: el Garage del auto con su salud («Buena»), la misión más urgente, la revisión técnica y el historial de lo que hicieron los talleres. Corte al traspaso («Si lo vendes»). Corte al planificador de viaje: ruta en el mapa, peajes, clima por ciudad y costo de combustible; termina en el Modo Conductor con Repuestín hablando. | «Tu Garage: la salud de tu auto» / «Su historia se va con él» / «Planifica tu viaje» | «Y tu auto tiene su Garage: su salud, las mantenciones que vienen, la revisión técnica y todo lo que le han hecho los talleres, en un solo lugar. Si lo vendes, su historia se va con él. ¿Sales de viaje? Planificas la ruta con peajes, clima y bencina, y yo te acompaño en el camino.» | App en dev: Garage (auto de prueba con datos completos), traspaso, viaje y Modo Conductor. **Sin** multas, TAG ni lo marcado «Próximamente». |
| **1:26–1:36** · Comunidad | Muro de la Comunidad: una pregunta con respuesta destacada, un concurso y la sección de autos en venta. | «Comunidad RepuesTop» | «En la Comunidad preguntas, compartes, participas en concursos y hasta vendes tu auto.» | Dev: Comunidad (web o app) con publicaciones creíbles. |
| **1:36** | Tarjeta de capítulo. | «2 · Tiendas de repuestos» | — | Tarjeta de marca. |
| **1:36–2:06** · Tiendas | Navegador: perfil público de una tienda (portada, logo, pestañas, promociones). Corte a la carga por Excel (el sistema ordena las columnas). Corte a una cotización y a un encargo con «Ofertar». Corte a «Pedidos recibidos» y aviso «Nueva venta». Termina con visitas de la tienda y «lo que buscan tus clientes», y el cartel QR para el mesón. | «Tu tienda propia» / «Sube tu catálogo desde tu Excel» / «Cotizaciones y encargos» / «Mira qué buscan tus clientes» | «Si tienes una tienda de repuestos, abres tu propia tienda en Repuestop. Subes tu catálogo desde tu Excel, o te ayudamos a cargarlo. Los clientes te encuentran por el auto al que le sirve tu repuesto. Respondes cotizaciones y encargos, vendes y despachas. Y ves quién te visita y qué buscan.» | Web dev con la tienda de grabación (Mabe Repuestos o similar): perfil, carga Excel (tomas ya grabadas en `estudio/public/tiendas_excel.mp4`), pedidos, encargos y visitas. |
| **2:06** | Tarjeta de capítulo. | «3 · Talleres» | — | Tarjeta de marca. |
| **2:06–2:31** · Talleres | Perfil público de Mecánica Tres Bujías (servicios, horario, opiniones). Corte al mural de fallas con «Enviar diagnóstico». Corte a la agenda del taller con citas y horas bloqueadas. Corte al trabajo por fases («Recibido → En revisión → Listo») visto desde el Garage del cliente. Cierra con el taller buscando un repuesto por patente. | «Te encuentran en tu comuna» / «Tu agenda en línea» / «El cliente sigue el avance» | «Si tienes un taller, te mostramos en tu comuna con tus servicios, horarios y opiniones. Respondes fallas, recibes citas en tu agenda y el cliente sigue el avance del trabajo desde su Garage. Y compras los repuestos por patente, para el auto que tienes en el elevador.» | Dev: perfil `/talleres/9-mecanica-tres-bujias`, mural, agenda (sesión del taller), fases del trabajo y búsqueda por patente. QR y código de referido desenfocados. |
| **2:31** | Tarjeta de capítulo. | «4 · Automotoras» | — | Tarjeta de marca. |
| **2:31–2:45** · Automotoras | App: panel y flota de una automotora; publicar un auto; bandeja con preguntas y ofertas; aviso público con «Ver su Garage». | «Tu flota en un solo lugar» / «El comprador ve el Garage del auto» | «Si eres automotora, registras tu flota por patente, publicas tus autos y conversas con los interesados. Y el comprador ve el Garage del auto: más confianza para cerrar el trato.» | App en dev con la sesión de la automotora de prueba. |
| **2:45–2:54** · Todo conectado e invitación | Vuelve el esquema de la escena 2, ahora con los cuatro perfiles unidos por líneas sólidas que se iluminan. Sellos: «Tiendas y talleres verificados», «Pago seguro con Flow», «Soporte por chat». Luego el esquema se aleja y aparece un quinto círculo vacío con «Tu empresa». | «Todo conectado» → «¿Tu empresa mueve a los conductores de Chile?» / «Conversemos: contacto@repuestop.cl» | «Tiendas y talleres verificados, pago seguro y soporte en el chat. ¿Tu empresa también mueve a los conductores de Chile? Conversemos.» | Gráfica animada de marca. |
| **2:54–3:02** · Cierre L2 | Cierre animado aprobado: logo grande, «Movemos Chile juntos» con franja amarilla, botón repuestop.cl y la línea «Disponible en la web y en Google Play». Sonido real de motor. | «Movemos Chile juntos» / «repuestop.cl» / «Disponible en la web y en Google Play» | Voz de cierre: «Repuestop, movemos Chile juntos.» | `estudio/public/cierre_L2.mp4` con la línea nueva. |

**Voz completa:** 365 palabras, unas 2,4 por segundo: ritmo tranquilo, con espacio para la música y las tarjetas.

## Texto del post (YouTube y Facebook)
> Publicidad · RepuesTop
>
> ¿Qué es RepuesTop? Te lo cuenta Repuestín en 3 minutos.
> Busca repuestos por tu patente, compara tiendas, pide un encargo, encuentra un taller y cuida tu auto en su Garage.
> Si tienes una tienda, un taller o una automotora, aquí te encuentran los conductores de todo Chile.
>
> 0:00 ¿Qué es RepuesTop? · 0:22 Conductores · 1:36 Tiendas · 2:06 Talleres · 2:31 Automotoras · 2:45 Empresas
>
> 👉 Entra a RepuesTop: https://repuestop.cl/?utm_source=youtube&utm_medium=video&utm_campaign=2027-ecosistema-3min
> 📱 App en Google Play: «RepuesTop»
> ¿Tu empresa quiere sumarse? Escríbenos a contacto@repuestop.cl
>
> Escenas actuadas: recreación. Voz sintética.

En Facebook, el mismo texto con `utm_source=facebook`. En reuniones se usa el archivo, sin texto.

**Hashtags:** #RepuesTop #RepuestosChile #RepuestosAutomotrices #TallerMecanico #Automotoras #AutosChile #MovemosChileJuntos

## Música y sonido
- Una pista alegre y moderna, que suba en la presentación y en el cierre y baje sola cuando habla Repuestín (−20 dB bajo la voz).
- **Prueba:** pista sintetizada propia (`scripts/sintetizar-musica-alegre.py`), sin licencias.
- **Versión final:** Pixabay Music con uso comercial y **sin** «Content ID Registered», anotada en `licencias.md`.
- Efectos propios: clic en cada toque, whoosh en los cortes, «ding» al aparecer cada sello. Motor real en el cierre L2.

## Edición
- 16:9. La web va en un marco de navegador y la app en un marco de celular, sobre la textura de marca, con luz, sombra y grano (`pro.jsx`), para que no se vea plano.
- Ritmo: una idea por plano, de 3 a 5 s. Zoom suave (1,3 a 1,5×) solo donde está la acción. Nada de chats que suben: siempre hacia abajo.
- Subtítulos pegados abajo, en mayúsculas blancas con la palabra activa en azul de marca. Los textos en pantalla son cortos y no repiten lo que dice la voz palabra por palabra.
- Tarjetas de capítulo con número grande y el ícono del perfil. Los cuatro íconos se repiten en el esquema del final.
- Datos de prueba creíbles (`references/datos_grabacion.md`): nombres reales inventados, sin «prueba» ni «demo», sin teléfonos, RUT, correos, patentes reales ni QR de dev.
- Paleta de redes: azul #0F4EC2, azul noche #1B2440, amarillo #F8C805. Plus Jakarta Sans.

## Qué hago yo
1. Capturas y grabaciones de la web en dev (navegador integrado) y de la app en el celular (Redmi conectado, con tu permiso del 21-dic: solo recorro y capturo, no compro ni publico).
2. Las tres viñetas del gancho con el elenco aprobado y el esquema animado del ecosistema.
3. La voz de prueba de Repuestín en local, sin créditos (imitando su muestra de voz), con sus tiempos por escena.
4. Montaje, música de prueba, subtítulos, hoja de contacto y revisión cuadro por cuadro.

## Qué necesito del equipo
| Qué | Para qué | De dónde |
|---|---|---|
| Iniciar sesión en dev con el comprador, la tienda, el taller y la automotora de prueba (lo hacen ustedes; yo no escribo claves) | Grabar el Garage, el viaje, la tienda, la agenda del taller y la flota | Navegador integrado o el celular; cuentas en `docs/pruebas/cuentas_prueba_fallas_local.md` |
| Un auto de prueba en el Garage con datos completos (mantenciones, revisión técnica, historial de taller) y un viaje guardado | Que el Garage se vea lleno y creíble | Cuenta del comprador de prueba en dev |
| Una automotora de prueba con 3 o 4 autos en su flota | Capítulo 4 | Dev (si no existe, se crea con su permiso) |
| Aviso de cuándo pasan a producción el Garage, el viaje, la Comunidad, las automotoras y los perfiles nuevos | El video se difunde recién entonces | Equipo de desarrollo |
| Voz final de Repuestín con créditos (cuenta de RepuesTop en ElevenLabs) y licencia comercial | Versión para publicar | ElevenLabs (la sesión la abren ustedes) |
| Visto bueno de los socios a la invitación para empresas y al correo contacto@repuestop.cl | Escena 2:45 | Socios |

## Requisitos antes de publicar
- Garage, viaje, Comunidad, automotoras y los perfiles nuevos de tiendas y talleres **en producción**, y cada escena revisada contra lo publicado.
- La búsqueda por patente activa en producción el día de la publicación.
- Voz de Repuestín con licencia comercial (la de prueba no sirve para publicar).
- Música con licencia anotada.
- No se dicen cifras de tiendas, usuarios ni repuestos; no se habla de planes, precios ni de «gratis»; no se dice «envíos a todo Chile» ni «100 % compatible».
- «Sí» explícito para publicar, red por red.

## Producción v1 (21-dic-2026) — versión de prueba
- **Voz:** imitación local de Repuestín (Chatterbox con `C:/voz/referencia_repuestin.wav`, sin créditos). La frase final se regeneró
  (semilla 21) porque la primera se alargó con ruido. El lema del cierre va con el audio del cierre L2 aprobado (motor y El Faraon).
  Alternativa lista: voz neural chilena «Lorenzo» (`C:/voz/ecosistema/neural/`), más clara pero no es Repuestín.
- **Duración:** 2:49 (voz con respiros para que se vean las pantallas).
- **Música:** pista propia sintetizada (`capturas-tmp/video/musica_alegre.wav`), sin licencias. Baja sola bajo la voz.
- **Código:** `estudio/src/video_ecosistema.jsx` (entrada `eco_index.jsx`), `preparar_ecosistema.py` (voz y tiempos),
  `preparar_eco_imagenes.py` (recortes, patentes cambiadas por «AB·CD·12»), `mezclar_ecosistema.py`, `cuadros_eco.mjs` (cuadros de revisión).
- **Capturas:** `capturas/web/` (web de pruebas, sin sesión) y `capturas/app/` (app de pruebas en el celular, comprador con 3 autos).
  En la edición se quitó la barra del celular, el aviso de almacenamiento y la ventana de planes con precio.

### Tomas que conviene regrabar con sesión (para la v2)
| Escena | Qué falta | Cuenta |
|---|---|---|
| Encargos | Chat real con Repuestín buscando un repuesto («Le escribí a 3 casas») | Comprador |
| Compra | Pago con Flow y código de retiro en el detalle del pedido | Comprador con un pedido de prueba |
| Garage / viaje | Modo Conductor con Repuestín hablando (abrirlo inicia un viaje real en la cuenta) | Comprador, con su permiso |
| Tiendas | Visitas de la tienda y «qué buscan tus clientes»; pedidos recibidos de la tienda de grabación | Tienda (Mabe Repuestos) |
| Talleres | Agenda del taller con citas y horas bloqueadas; avance del trabajo por fases | Taller (Mecánica Tres Bujías) |
| Automotoras | Panel, flota y bandeja de una automotora; un aviso con «Ver su Garage» | Automotora de prueba (no existe aún en dev) |
| Datos de prueba | La tienda «Repuestos Prueba Avanzado 9dic» y el código «PRUEBA-API-001» se ven en la ficha del repuesto: usar un producto de Mabe Repuestos | Equipo |

## v2 visual (21-dic-2026)
El usuario encontró la v1 «demasiado hecha por IA». La v2 cambia solo lo visual (misma voz y tiempos): azul noche con luz de taller y grano,
capítulos como patentes chilenas («CO·ND·01», «TI·EN·02», «TA·LL·03», «AU·TO·04»), ecosistema como mapa de caminos con línea central amarilla,
equipos en perspectiva con sombra de contacto, gancho con ambientes (calle, mesón, taller), sin emojis ni píldoras. Estilo aprobado con
cuadros antes de renderizar (`final/estilo_antes_despues.jpg`). Video: `final/video_ecosistema_v2.mp4`. El código de la v1 quedó en
`estudio/src/video_ecosistema_v1.jsx`. Ojo: si Edge se está actualizando, renderizar con Brave (`--browser-executable` de Brave).
