# La pandilla RepuesTop — elenco para cómics y series
Propuesta 1 · 26-nov-2026 · **elenco aprobado el 26-nov** · capítulo 1 en producción, escena por escena · no publicar nada sin el «sí».

## Dónde está
- Imágenes: Drive `contenido/2026-11-26-personajes-comic/final/` (elenco, caras, escena de prueba y recortes sin fondo).
- Código: `estudio/src/comic/` · exportar: `node estudio/render_comic.mjs` (usa Chrome).
- Uso: `<Personaje quien="cata" expresion="feliz" pose="senala" espejo habla={0.5} />`.
  Caras: neutro, feliz, sorpresa, preocupado, canchero, enojado. Poses: quieto, pulgar, senala, cintura, arriba, muestra.
  `habla` (0 a 1) abre la boca para sincronizar la voz. El teléfono, la tablet y la pieza solo salen en la pose `muestra`.

## Estilo
Escenas de acción: **vista de lado completa** (poses en `estudio/src/comic/perfil.jsx`), sin mezclar frente y lado.
Capó aprobado: angosto, visto de lado. El Cuñado de lado tiene trasero bien marcado (sin exagerar), reservado para un chiste de situación (por ejemplo, bota las cajas al agacharse).
Escena 1, versión 4, **aprobada el 26-nov**: `contenido/2026-11-26-reel-comic-cap1/escenas/cap1_escena1_v4.png`.
Escena 2, **aprobada el 26-nov**: `contenido/2026-11-26-reel-comic-cap1/escenas/cap1_escena2.png` (texto de arriba nuevo: «Batería, bujías, filtro… y nada.»).
Escena 3, **aprobada el 26-nov** (con la frase nueva): `contenido/2026-11-26-reel-comic-cap1/escenas/cap1_escena3_v2.png`. Cata de lado sin cintillo (colet rojo en la cola), chaqueta cerrada y cartera de hombro con tapa. Captura real de repuestop.cl/fallas (`node estudio/capturar_fallas.mjs`). Frase propuesta: «Cuenta la falla en RepuesTop antes de comprar otro repuesto», porque el 26-nov producción mostraba 0 talleres publicados y no conviene prometer que «los talleres te responden».
Escena 4, versión 9 (27-nov, vista original; mano derecha con la pose de la referencia y el estilo del cómic: tres dedos y pulgar, sin uñas ni pliegues), **aprobada** el 27-nov (Don Lucho es derecho: matraca con dado en la mano derecha y la izquierda apoyada en el auto, manos del Cuñado con el pulgar hacia el cuerpo; de día no va linterna): `contenido/2026-11-26-reel-comic-cap1/escenas/cap1_escena4_v9.png` (texto nuevo arriba «Llega Don Lucho, el maestro del taller»; el Cuñado bota las cajas con el trasero).
Caricatura plana de comedia, borde azul noche (#1B2440), ojos grandes con párpado, vista 3/4.
**No copiar series existentes:** sin piel amarilla ni la boca/ojos típicos de Los Simpson (marca de Disney; podrían reclamar).

## Personajes
| Nombre | Rol | Maña | Función que muestra |
|---|---|---|---|
| Seba | Dueño del auto | Le cree al último que le habló | Patente y encargos |
| El Cuñado | El que «sabe de autos» | Nunca admite que se equivocó | Fallas y talleres |
| Don Lucho | Maestro del taller (la solución) | Explica con peras y manzanas | Agenda del taller |
| Doña Carmen | Dueña de la repuestera | Sabe de memoria dónde está todo | Carga por Excel |
| Cata | Conductora primeriza | Pregunta todo y anota | Repuestín |
| Nando | Desarmaduría | Tiene de todo, no encuentra nada | Publicar sus piezas |

Reglas: el humor es la maña, nunca el físico, el origen ni el oficio. Español simple, sin modismos. Aviso «Recreación».

## Serie recomendada: «El auto de Seba»
Capítulo 1, «El diagnóstico del cuñado» (reaprovecha el guion R1).
- **Objetivo:** que la gente siga la serie y conozca Fallas y talleres. **Público:** conductores.
- **Red y formato:** reel 9:16, unos 22 s (Instagram, TikTok, Facebook, Shorts).

| Tiempo | Escena | Texto o voz |
|---|---|---|
| 0–3 s | Auto con el capó levantado: Cuñado inclinado sobre el motor, Seba preocupado | Texto: «Tres repuestos comprados y el auto sigue igual.» Cuñado: «Es el alternador.» |
| 3–8 s | Seba rodeado de cajas | Seba: «Ya cambié… tres.» |
| 8–14 s | Cata muestra el celular y la pantalla real de Fallas | Cata: «Cuenta la falla en RepuesTop y los talleres te responden.» |
| Escena de la app (entre las anteriores; en revisión, 27-nov) | Seba mira el celular; formulario real con ejemplo sin enviar y diagnóstico real de la versión de pruebas (versión 2 en revisión: `cap1_escena_app_v2.png`, con «Mecánica Tres Bujías») | «1. Cuento la falla» · «2. Llega el diagnóstico» · Seba: «¡Ya me llegó un diagnóstico!» |
| 14–18 s | Don Lucho revisa; Cuñado incómodo | Lucho: «Vamos a revisarlo con calma.» Cuñado: «Yo dije que podía ser eléctrico.» |
| 18–22 s | Cierre L2 compradores | «Pago seguro con Flow» + motor + voz de cierre |

- **Texto del post:** «Todos tenemos un cuñado que sabe de autos 😅 Antes de comprar otro repuesto, cuenta la falla en RepuesTop. ¿Quién es el tuyo? repuestop.cl»
- **Hashtags:** #RepuesTop #RepuestosChile #Mecánica #Autos #TallerMecánico #HumorDeAutos
- **Edición:** cortes cada 2–3 s, golpe de cámara en cada remate, subtítulos grandes, música liviana de comedia.
- **Captura (agente):** pantalla de Fallas en dev, sin datos de prueba ni diagnósticos privados a la vista.
- **Del equipo:** aprobar elenco y guion. Voces: ElevenLabs en plan pagado antes de publicar.

Capítulos siguientes: 2) Cata pide su primer repuesto con Repuestín. 3) Doña Carmen sube su catálogo desde Excel (tiendas).

**Escena de la app (27-nov):** pantallas de dev-repuestop.repuestop.cl con la cuenta de comprador de prueba (la sesión la inició el usuario; no se publicó nada). Recortes en `estudio/public/comic/app_falla.png` y `app_diagnostico.png` (se cortó el precio por ser dato de prueba). Quedan visibles el nombre del taller de prueba, su nota y «bateria» sin tilde.

**Taller del ejemplo (27-nov):** el usuario rechazó que aparezca «Grua don Elias» (es una grúa). Fotos de perfil propuestas (`estudio/logos_taller.mjs`, en Drive `.../2026-11-26-reel-comic-cap1/taller/`): 1 Mecánica Pistón Ñielol, 2 Mecánica General Temuco City, 3 Mecánica Tres Bujías. Falta elegir. Un taller ya aprobado solo puede cambiar logo, teléfono y horario; el nombre no tiene botón para cambiarse (ni en el backoffice), así que se propone una cuenta de taller de prueba nueva.
Elegido el 27-nov: **3, Mecánica Tres Bujías**, en una cuenta de taller de prueba nueva que crea el usuario (`dev-repuestop.repuestop.cl/taller/registro`), acredita en `/perfil/mi_taller` y aprueba en `dev-backoffice.repuestop.cl`. Documentos de prueba (`estudio/docs_prueba.mjs`) y foto en la carpeta `taller/` de Drive. Después: falla de ejemplo del comprador (preguntar antes de enviar) y diagnóstico del taller «Puede ser el motor de arranque o una falla eléctrica. Conviene revisarlo antes de cambiar más repuestos.», y capturar de nuevo `app_diagnostico.png`. El diagnóstico exige taller aprobado y agenda con horario.
Cuenta «Mecánica Tres Bujías» creada y **aprobada** el 27-nov. Pendiente: enviar el diagnóstico a la falla de prueba #8 (Hyundai Accent, sin diagnósticos; la tarjeta no muestra el título de la falla) y capturar desde la cuenta del comprador.
Diagnóstico enviado el 27-nov desde «Mecánica Tres Bujías» a la falla de prueba #8: «Algo eléctrico» / «Revisemos antes de cambiar más repuestos.» (sin precio). La escena usa la vista de detalle recortada (sin la franja de fecha y precio); queda visible «Sin aceptar» y «Sin opiniones aún».
**Cambios pedidos el 27-nov:** la mano de Seba debe verse derecha (redibujada con foto de referencia, `ManoCelular`), y primero va la imagen de Seba y después una **vista desde sus ojos (POV)** usando la app. En revisión: `cap1_escena_celular.png` (sin pantallas, recomendada) y `cap1_escena_app_v3.png` (con pantallas). Siguiente: POV con las manos de Seba manejando la app (formulario y diagnóstico).
El 27-nov eligió la versión **sin pantallas** y pidió que en la mano (vista desde el lado del pulgar) se vea **solo el pulgar**: en revisión `cap1_escena_celular_v2.png`.
Rechazó la v2 («parece 2 manos en una», pulgar muy grande, mano chica) y pidió buscar referencias. En revisión `cap1_escena_celular_v3.png`: mano en una sola silueta más grande, pulgar corto y puño recto de la manga.
`cap1_escena_celular_v3.png` **aprobada** el 27-nov. Sigue el POV de Seba usando la app: POV 1 escribe la falla; POV 2 le llega el diagnóstico («¡Ya me llegó un diagnóstico!»).
POV 1 **aprobado** el 27-nov: `cap1_pov1_falla.png` (`estudio/src/comic/pov.jsx`; pantalla real `public/comic/pov_falla.jpg`; el teclado es dibujado; fondo desenfocado; pose de dos pulgares tomada de una referencia).
POV 2 **aprobado** el 29-nov: `cap1_pov2_diagnostico.png`. Con eso quedan aprobados todos los dibujos; sigue la etapa de voces.

**Orden final del capítulo 1** (archivos en Drive `.../escenas/`): 1 `cap1_escena1_v4` · 2 `cap1_escena2` · 3 `cap1_escena3_v2` · 4 `cap1_escena_celular_v3` · 5 `cap1_pov1_falla` · 6 `cap1_pov2_diagnostico` · 7 `cap1_escena4_v9` · 8 cierre L2 (`estudio/public/cierre_L2.mp4`). La imagen `cap1_escena_app*` con tarjetas quedó fuera. Después: voces, movimiento y montaje (subtítulos y música).

## Voces del capítulo 1 (29-nov)

| Orden | Personaje | Voz (ElevenLabs) | Frase | Estado |
|---|---|---|---|---|
| 1 | Cuñado | Cristian Cornejo | «Eso es el alternador.» (en el video el globo ya dice lo mismo) | Grabada (R1) · `01_cunado_eso_es_el_alternador.mp3` |
| 2 | Seba | Ignacio – Natural Chilean, unhurried pace | «Ya cambié… tres.» | Grabada (R1) · `02_seba_ya_cambie_tres.mp3` |
| 3 | Cata | Catalina – Chilean Spanish | «Cuenta la falla en RepuesTop antes de comprar otro repuesto.» (escribir «Repués Top» al generar) | Aprobada 30-nov · `03_cata_cuenta_la_falla.mp3` |
| 4 | Seba | Ignacio – Natural Chilean | «Voy a contar lo que le pasa.» | Aprobada 30-nov · `04_seba_voy_a_contar.mp3` |
| 6 | Seba | Ignacio – Natural Chilean | «¡Ya me llegó un diagnóstico!» | Aprobada 30-nov · `06_seba_ya_me_llego_diagnostico.mp3` |
| 7 | Don Lucho | Diego – Deep Narrative (opción A, elegida) | «Vamos a revisarlo con calma.» | Aprobada 30-nov · `07_lucho_vamos_a_revisarlo_A_diego.mp3` |
| 7 | Cuñado | Cristian Cornejo | «Yo dije que podía ser eléctrico.» Debe cerrar con punto final, sin sonar a pregunta | Rehecha 29-nov (el tono baja al final), aprobada 30-nov · `07_cunado_yo_dije_electrico_v2.mp3`. La toma vieja `07_cunado_yo_dije_electrico.mp3` no se usa |

El POV 5 va sin voz (sonido de teclado). Cierre L2 ya tiene voz. Sin narrador. Copias en Drive `contenido/2026-11-26-reel-comic-cap1/voces/`.

## Movimiento (30-nov)
Se anima escena por escena y se aprueba cada una. Código `estudio/src/comic/anim.jsx` (boca según `habla.json`, hecho con `python -I comic_habla.py`); voces en `estudio/public/comic/voz/`; sonido `estudio/mezclar_comic.py`. Videos en Drive `.../2026-11-26-reel-comic-cap1/movimiento/`. Escena 1 **aprobada** el 30-nov (`cap1_mov_escena1.mp4`). Escena 2 **aprobada** el 30-nov (`cap1_mov_escena2.mp4`). Escena 3 **aprobada** el 30-nov (`cap1_mov_escena3.mp4`). Escena 4 (Seba y su celular; termina entrando a la pantalla) **aprobada** el 30-nov (`cap1_mov_escena4.mp4`). Vistas de la app **aprobadas** el 30-nov: `cap1_mov_escena5_app_falla.mp4` y `cap1_mov_escena6_app_diagnostico.mp4` (composiciones `Cap1P1` y `Cap1P2`). Escena de Don Lucho **aprobada** el 30-nov: `cap1_mov_escena7_don_lucho.mp4`.

**Video completo v1 (30-nov, en revisión):** `.../final/reel_comic_cap1_v1.mp4` y `texto_post.md`; se arma con `python -I montar_comic.py` (desde `estudio/`). Antes de publicar: el 30-nov había 0 talleres publicados en producción.

## Enfoque nuevo del capítulo 1 (10-dic-2026, propuesta en revisión)
El usuario pidió cambios al video v1: el Cuñado pasa a ser un **mecánico que cobra de más** (referencia: mecánico pícaro con delantal sucio y billetes) y **Repuestín con capa** reemplaza a Cata.
- Lámina: Drive `.../escenas/cap1n_personajes_v1.png` y `cap1n_caras_v1.png` (`node estudio/render_nuevos.mjs`; código `estudio/src/comic/nuevos.jsx`; el estafador es `<Personaje quien="cunado" estafa expresion="picaro" />`, y las escenas aprobadas no cambian). Nombre propuesto: «Don Cobra». v1 corregida el 10-dic: Don Cobra más malvado (cejas en V, ojeras, bigote enroscado) y Repuestín más joven (pelo y bigote gris corto) con la boca dentro de la cara; v2 corregida el 10-dic: gorra a la medida con el logo oficial (`logo_icono.js`, «Repues» gris + «Top» azul, Montserrat) y más pelo castaño oscuro (el pelo gris al lado lo envejecía); v3 rechazada: Repuestín debe tener canas o pelo blanco. v4 (10-dic): pelo blanco abundante y ondulado, bigote blanco corto y cara joven; v4 rechazada («no se parece a Repuestín, se ve un señor diferente»). v5 (10-dic): rasgos de la mascota en estilo cómic: ojos cerrados de risa, nariz grande redonda, cachetes rosados, bigote blanco grande con puntas, cejas y mechones blancos, pulgar arriba a la izquierda y mano en la cintura, overol con líneas blancas, capa flameando; v5 «está mejor»; v6 (10-dic): gorra encajada en la cabeza (sin espacio con el pelo, panel de atrás completo), bigote un 15 % más chico y capa que cae de los dos hombros por detrás (antes parecía bufanda); v6 rechazada (el pelo salía por fuera de la gorra y la gorra dejaba mucho espacio). v7 (10-dic): copa que sigue la forma de la cabeza con poca holgura, el borde aprieta el pelo (mechones aplastados por debajo) y las cejas quedan bajo el borde; v7 rechazada (gorra apretada se ve mal, la nariz tapaba un ojo, sin cejas). v8 (10-dic): gorra un poco suelta con el pelo saliendo bajo el borde, cejas blancas a la vista, nariz más chica encima del bigote y ojo derecho separado; **v8 aprobada el 10-dic** (`cap1n_personajes_v8.png`, `cap1n_caras_v8.png`): personajes Don Cobra y Repuestín aprobados. Escena 1 nueva v1 **aprobada el 10-dic** (`escenas/cap1n_escena1_v1.png`; `Escena1N` en `estudio/src/comic/cap1n.jsx`, `node estudio/render_nuevos.mjs estudio/out/comic/nuevos escenas`): Don Cobra de lado con delantal, pulsera, bigote enroscado y sonrisa con dientes; lista «Diagnóstico» en atril; nube con plata; globo «Esto le va a salir caro.». Escena 2 nueva v1 **aprobada el 10-dic** (`escenas/cap1n_escena2_v1.png`, `Escena2N`): igual a la aprobada, con Don Cobra al fondo (delantal, cara de malo). Escena 3 nueva v1 **aprobada el 10-dic** (`escenas/cap1n_escena3_v1.png`, `Escena3N`): pantalla real de Fallas arriba, etiquetas «Talleres acreditados · Con opiniones · Agendas tu hora», Repuestín llega flotando con capa y celular (`pose="celular" capa="izq"`), Seba sorprendido; globo «No tienes por qué aguantar a un mecánico que te cobra de más.» (la 2.ª frase «Cuenta tu falla en RepuesTop.» va en la animación). Escenas 4 a 6 (celular, POV falla, POV diagnóstico) quedan igual. Escena 7 nueva v1 **aprobada el 10-dic** (`escenas/cap1n_escena7_v1.png`, `Escena7N`): igual a la aprobada con Don Cobra (delantal) retrocediendo y botando las cajas; sin la frase «Yo dije que podía ser eléctrico»; cartel «Llega Don Lucho, de un taller acreditado.». Escena 8 nueva v1 en revisión (`escenas/cap1n_escena8_v1.png`, `Escena8N`, `AutoAndando`): Seba feliz manejando el auto con el capó cerrado, humo y líneas de velocidad; Repuestín con el pulgar arriba; cartel «Seba ya anda tranquilo.»; globo «Con RepuesTop, encuentra talleres acreditados.». v1 rechazada (la carrocería parecía furgoneta). v2 en revisión (`cap1n_escena8_v2.png`): auto hatchback redibujado con una foto real de un Toyota Yaris de lado (Wikimedia Commons «Toyota Yaris (Side) (2), Jakarta»): largo 2,35 veces el alto, rueda 38 % del alto, entre ejes 70 % del largo. v3 **aprobada el 10-dic** (`cap1n_escena8_v3.png`): la ventana de la puerta trasera termina en el marco de la puerta y sigue un vidrio chico fijo en la carrocería (referencia del usuario: Yaris nuevo de lado). Escenas 1, 2 y 7 v2 **aprobadas el 10-dic** (todos los dibujos del enfoque nuevo listos; sigue la etapa de voces) (`cap1n_escena1_v2`, `_2_v2`, `_7_v2`): mismo auto nuevo con capó abierto (`AutoAndando capo quieto`); el resto igual a las v1 aprobadas.
- Palabras: «talleres acreditados» (no «certificados»: la página dice acreditados y verificados); «que te cobra de más» (no «usurero»). Las opiniones y la agenda están verificadas (producto.md). No prometer «no gastarás dinero».

| # | Escena | Voz / texto | Trabajo |
|---|---|---|---|
| 1 | Don Cobra bajo el capó; aparece su lista: Falla grave ✓ · Piezas nuevas ✓ · Mano de obra ✓ · Total $$$$$ | Don Cobra: «Esto le va a salir caro.» Texto: «Tercera visita al mecánico… y el auto sigue igual.» | Redibujar |
| 2 | Seba con las cajas (actual) | Seba: «Ya cambié… tres.» | Delantal a Don Cobra al fondo |
| 3 | Repuestín llega volando con capa y muestra Fallas en el celular | «No tienes por qué aguantar a un mecánico que te cobra de más. Cuenta tu falla en RepuesTop.» Texto: Talleres acreditados ✓ Con opiniones ✓ Agendas tu hora ✓ | Nueva |
| 4–6 | Seba con su celular, escribe la falla, llega el diagnóstico (actuales) | Voces actuales de Seba | Sin cambios (más cortas) |
| 7 | Llega Don Lucho; Don Cobra se va y bota las cajas | Lucho: «Vamos a revisarlo con calma.» | Delantal a Don Cobra; sale «Yo dije que podía ser eléctrico» |
| 8 | Seba enciende el auto y se va andando | Repuestín: «Con RepuesTop, encuentra talleres acreditados.» | Nueva |
| 9 | Cierre L2 | Actual | — |

Unos 27 s (v1: 32 s). Voz de Repuestín por elegir (Diego ya es Don Lucho).

**Entonación (10-dic):** al usuario le gustan las voces, no la entonación. Eligió «probar con indicaciones»: modelo Eleven v3 con
indicaciones de actuación entre corchetes (no se leen en voz alta), 3 tomas por frase, y se elige la que mida bien con
`python -I estudio/medir_tono.py <mp3>` (compara el final con el resto, en semitonos). Medición de las voces del v1:
todas bajan al final salvo `v2` «Ya cambié… tres.» (plana, −0,3). Textos propuestos (el texto visible no cambia):
- Don Cobra: «[mischievously] Esto le va a salir... caro.»
- Seba: «[tired sigh] Ya cambié... tres.»
- Repuestín: «[warm, confident] No tienes por qué aguantar a un mecánico que te cobra de más.» · «[cheerful] Cuenta tu falla en Repués Top.» · «[proud, friendly] Con Repués Top, encuentra talleres acreditados.»

Generadas el 10-dic (sí del usuario), Eleven v3, estabilidad al medio; voz de Repuestín: **Edgar – Rich, Serious and Steady**
(chileno). v3 entrega 2 tomas por clic. 12 tomas en `estudio/public/comic/voz/v3prueba/` y en Drive `.../voces/v3_prueba_10dic/`:
cobra_1/2, seba_1/2, repu1_1/2, repu2_1/2 y repu2b_1/2 (con «Repués Tóp»), repu3_1/2. Todas bajan al final (−1,5 a −6,7 semitonos).
El transcriptor oye «repuesto» en las 4 de la frase 2 (puede ser sesgo del transcriptor; confirmar de oído). Gasto: unos 260
créditos (quedan ~6.950). Preseleccionadas: cobra_1, seba_2, repu1_1, repu2b_1, repu3_2. **Elegidas por el usuario (10-dic): cobra_1 y seba_1.** La voz de Edgar para Repuestín no lo convenció: se buscan otras. Probadas el 10-dic con «Con Repués Top, encuentra talleres acreditados.»: Vicente Valdebenito – Warm, Versatile (`vicente_1/2`), Marco – Warm and Friendly (`marco_1/2`), Bramante – Delusional & Whimsical (`bramante_1/2`) y Vicente Valdés – Warm, Deep (`valdes_1/2`); todas bajan al final. Carlos y Matías – Warm Chilean Narrator piden plan pagado (no se usaron). Gasto total del día: unos 500 créditos (quedan ~6.700). El usuario eligió **Vicente Valdebenito**, pero suena muy joven: se hicieron versiones más mayores en el computador (sin créditos) con ffmpeg `rubberband` (formant=shifted): `vicente_mayorA` (−2 semitonos, 4 % más lento), `B` (−3 st, 6 % más lento, +3 dB en 250 Hz), `C` (como B, 8 % más lento, temblor `tremolo=f=5.5:d=0.12` y lowpass 7,5 kHz). `vibrato` deja el audio en silencio: no usarlo. El usuario rechazó las 3 (se nota el efecto de edición). Se diseñó una voz en ElevenLabs (Diseño de Voz v4, 140 créditos con texto de muestra propio; sin texto cuesta 350): descripción «A warm, cheerful Chilean man in his mid-60s with a native Santiago, Chile accent… experienced old mechanic and a kind-hearted superhero… genuinely aged, slightly husky but healthy voice…». Muestras `diseno_1/2/3` (orden de las filas de la página; las 3 dicen «Repuestop» claro). El usuario eligió **diseno_3**; quedó guardada en la cuenta como voz **«Repuestin - Chileno mayor alegre»** (etiqueta idioma Español). Frases generadas con v3: `rep1_1/2` y `rep1b_1/2` (frase 1, la b con «[warm, firm statement, reassuring]»), `rep2_1/2` (frase 2), `rep3_1/2` (frase 3). Mejores por medición: rep1_1 (−2,0), rep2_1 (−1,4), rep3_1 y rep3_2 (−5,2). El transcriptor pone «¿…?» en la frase 1 (puede ser por la gramática de «No tienes por qué…»); confirmar de oído. **Voces finales aprobadas (10-dic)** en `estudio/public/comic/voz/`: `n1_cobra` (cobra_1), `n2_seba` (seba_1), `n3_repuestin_a` (rep1_1), `n3_repuestin_b` (rep2_1), `n8_repuestin` (rep3_1); copias en Drive `voces/`.

**Movimiento del enfoque nuevo:** código `estudio/src/comic/animn.jsx` (composiciones `Cap1N1`…), sonido `python -I mezclar_comic.py n1` (clave `n1` → `out/comic/en1_mudo.mp4` → `en1.mp4`). `Lista` acepta `marcas`/`total` para animarse (por defecto = dibujo aprobado; lámina comprobada idéntica). Escena 1 v1 (3,9 s) **aprobada el 10-dic**: Drive `movimiento/cap1n_mov_escena1.mp4`. Escena 2 v1 (`Cap1N2`, 4,2 s; voz desde el cuadro 30, suspiro con ojos cerrados, «tres» en el cuadro 101) **aprobada el 10-dic**: `movimiento/cap1n_mov_escena2.mp4`. Escena 3 v1 (`Cap1N3`, 6,2 s: Repuestín entra volando, pantalla de Fallas sale de su celular, frase a desde el cuadro 20, frase b desde el 118, «repuestop.cl/fallas» en el 144 y sellos en 150/156/162) **aprobada el 10-dic**: `movimiento/cap1n_mov_escena3.mp4`. Escenas 4 a 6 siguen con sus animaciones aprobadas (`Cap1E4`, `Cap1P1`, `Cap1P2`). Escena 7 v1 (`Cap1N7`, 3,7 s: Don Lucho «Vamos a revisarlo con calma.», Don Cobra pícaro → nervioso, retrocede y bota las cajas, sin frase) **aprobada el 10-dic**: `movimiento/cap1n_mov_escena7.mp4`. Escena 8 v1 (`Cap1N8`, 4,5 s: el auto arranca y anda en su lugar con las ruedas girando (`AutoAndando giro`, 0 = dibujo aprobado; láminas comprobadas idénticas), Repuestín salta con el pulgar arriba y dice la frase desde el cuadro 20, el auto sale por la derecha en el 106) en revisión: `movimiento/cap1n_mov_escena8.mp4`. El usuario rechazó el sonido sintético del auto (`motor`/`whoosh_auto`). Se probaron grabaciones reales CC0 de BigSoundBank (las del cierre L2, carpeta de edición `sonidos_cierre/`), cortadas en `estudio/public/comic/sfx/` (créditos en `creditos.md`; en la mezcla se escriben `real:<nombre>`): **A** `n8a` = ralentí (0187, 24–27,6 s) + partida del mismo auto (0187, 28–31,4 s) al salir; **B** `n8b` = 0189 arranca fuerte y se aleja (0–4,6 s). Drive `cap1n_mov_escena8_sonidoA/B.mp4`. **El usuario eligió A (11-dic)**; escena 8 aprobada (`en8.mp4` = `en8a.mp4`).

**Video completo v2 (11-dic, en revisión):** `python -I montar_comic_n.py` (desde `estudio/`; orden n1, n2, n3, 4, 5, 6, n7, n8 + cierre L2 compradores, música «Happy Ukulele» con la voz encima) → `out/comic/cap1n_final.mp4`, Drive `final/reel_comic_cap1_v2.mp4`. Dura 38,6 s (escenas 32,9 s + cierre 5,6 s), −16 LUFS. El usuario lo encontró «bueno», pero pidió que el cierre invite a confiar y a no pagar de más: **11-dic** se agregó la frase de Repuestín «Compara, elige con confianza y no pagues de más.» (voz `n8_repuestin_b`, toma rep4_1, baja 5,5 semitonos; segundo globo desde el cuadro 116; el auto sale antes). Se evitó «más barato» y «gratis» (el diagnóstico no es gratis). **Video v3 (41,5 s) aprobado el 11-dic**: Drive `final/reel_comic_cap1_v3.mp4`.
