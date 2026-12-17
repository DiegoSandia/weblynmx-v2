# Prompts de imágenes — versión 3

La v2 arregló la monotonía pero no el problema de fondo: **las imágenes mostraban
herramientas y metáforas, no el trabajo**. Un lente bonito no dice "producción de
video"; dice "alguien tiene un lente".

Esto importa más ahora que antes, porque en celular y en desktop cada imagen de
servicios ya lleva su título encima. La imagen tiene que sostener la afirmación.

## Corrección: por qué salían viejas

La v1 pedía textualmente **Kodak Portra 400 escaneada en tambor, grano visible,
halación, saturación baja, subexpuesta 1/3 de paso**, más una sección de MATERIA que
exigía polvo, micro-rayones y cantos golpeados, y escenarios "gastados". La v2 y la
v3 lo heredaron sin cuestionarlo. Encima, cada prompt a partir del segundo empezaba
con "mismo **grano** que la imagen adjunta", o sea, pedía el envejecido otra vez.

Eso era un error de dirección, no del generador: **un estudio que vende video, web y
pauta no se puede ver como un archivo fotográfico de los setenta.** La estética
peleaba contra el producto.

Lo corregido: captura digital actual, exposición correcta, sin grano ni emulación de
película, materiales sanos en vez de desgastados, y una lista de exclusión que prohíbe
el look retro explícitamente. La paleta (crema, tinta, acento terracota) y la luz
direccional se quedan: eso es la marca, y eso sí funciona.

## La única regla nueva de la v3

> Cada imagen muestra **el trabajo ocurriendo o su resultado**, dentro de un
> negocio local reconocible. No la herramienta sola sobre una mesa.

Lo demás —luz, color, película, materia, manos— se queda igual que en la v2, para
que la serie no se parta a la mitad.

## Lo que sigue prohibido, sin excepción

Nada de **texto legible, números, porcentajes, logotipos ni marcas reales** en
ninguna pantalla del encuadre. Un "+340% ROAS" inventado en una imagen no es
ambiente: es un resultado falso, y el sitio ya tiene suficiente problema de prueba.
Las pantallas muestran formas, bloques y color, nunca datos.

La foto de "Quiénes somos" **no se genera**. Esa va real o no va.

---

## Cómo usarlos

1. Pega el **mensaje 1** y genera IMG-01. Ese fija luz, color y grano.
2. Para cada una de las otras cinco: **adjunta IMG-01** y pega el mensaje que toca.
3. Guarda en `public/img/` con el nombre exacto. JPEG calidad ~82, máx. 400 KB.

| Archivo | Dimensiones | Proporción |
| --- | --- | --- |
| `01-hero-banda.jpg` | 2100 × 900 | 21:9 |
| `02-produccion-video.jpg` | 1600 × 2000 | 4:5 |
| `03-desarrollo-web.jpg` | 1600 × 2000 | 4:5 |
| `04-redes-contenido.jpg` | 1600 × 2000 | 4:5 |
| `05-pauta-tracking.jpg` | 1600 × 2000 | 4:5 |
| `12-paquetes.jpg` | 1600 × 2000 | 4:5 |

---

## Mensaje 1 — IMG-01 · `01-hero-banda.jpg` · 2100 × 900

```
Fotografía documental de oficio, tomada con cámara real. No render, no ilustración,
no banco de imágenes. Proporción 21:9, muy panorámica, 2100 × 900 px.

LUZ: una sola fuente dura y direccional, sin difusor, entrando desde la izquierda a
unos 45° y 50° de elevación, con un relleno discreto que mantiene legible la sombra.
Sombras de borde nítido, limpias. Ratio de contraste 4:1. Es luz de día entrando por
una ventana grande, no luz de estudio publicitario ni penumbra nostálgica.

COLOR: crema cálido (#FBFAF8), negro profundo (#12110F) y grises de metal. Un único
acento terracota mate (#D24A29), presente en un solo elemento del encuadre. Ningún
otro color saturado. Si hay una pantalla encendida, su luz también es terracota.

ACABADO: captura digital de medio formato, actual. Exposición correcta, blancos
limpios, negros con detalle, color fiel. Sin grano añadido, sin emulación de película,
sin halación, sin viraje sepia ni ámbar, sin textura de escaneo. La imagen tiene que
parecer tomada este año, no rescatada de un archivo.

MATERIA: materiales reales y actuales, en buen estado. El equipo se usa a diario y se
nota, pero está cuidado y limpio: sin polvo, sin óxido, sin pátina, sin micro-rayones,
sin cantos golpeados. Madera y metal sanos, no desgastados.

MANOS: manos de adulto trabajando, entrando desde un borde del encuadre, nunca
completas ni centradas, sin rostro. Dedos parcialmente ocultos por el objeto que
sostienen. Uñas cortas, sin anillos, sin reloj, sin tatuajes.

TOMA: cenital, 90° sobre la mesa. Hasselblad X2D con XCD 45 mm, f/9, a 1.2 m.

ESCENA: la mesa de trabajo de un equipo pequeño en plena jornada, vista desde arriba.
Las tres disciplinas conviven en la misma superficie y se nota que pertenecen al
mismo encargo: un monitor de campo pequeño apoyado de canto que muestra un fotograma
de comida siendo emplatada; junto a él, una hoja impresa con el boceto de una página
web dibujado a mano en bloques y rectángulos; y una cuadrícula de calendario trazada
a lápiz con marcas de palomita. Entre las tres cosas, un lente de cine recostado y un
cable BNC enrollado, en segundo plano, fuera del centro.

El desorden es el de quien está trabajando, no el de una foto acomodada. Las hojas se
enciman un poco. Hay una taza fuera de cuadro cuya sombra sí entra.

ACENTO: la luz del monitor de campo es terracota y tiñe apenas el borde de la hoja
más cercana.

MANOS: una mano entra desde el borde izquierdo y acaba de dejar la hoja del boceto
sobre la mesa; los dedos todavía la tocan.

NO INCLUIR: look vintage, retro, analógico o de época. Grano de película, viñeta,
viraje sepia, ámbar o mostaza, desgaste, óxido, polvo, objetos antiguos o de otra
década. Texto legible, números, porcentajes, logotipos, marcas de agua,
interfaces reconocibles de ninguna aplicación. Fondo degradado, estudio infinito,
reflejo simétrico bajo los objetos, bokeh de luces de fondo, humo, niebla,
gotas de agua, pétalos, plantas decorativas, composición centrada y simétrica,
rostros, personas de cuerpo entero, acabado 3D limpio, HDR, luz suave difusa de
tres puntos.
```

---

## Mensaje 2 — IMG-02 · `02-produccion-video.jpg` · 1600 × 2000

```
Misma luz, mismo color y mismo acabado digital limpio que la imagen adjunta.
Fotografía documental de oficio, cámara real. Proporción 4:5 vertical, 1600 × 2000 px.

TOMA: Leica SL2 con 50 mm, f/2.0, a 60 cm. Altura de pecho, ligeramente en picada.
Profundidad de campo corta.

ESCENA: el momento exacto de grabar dentro de un restaurante. En primer plano y
enfocada, la pantalla abatible de una cámara de cine, encendida, mostrando el encuadre
de un plato siendo terminado: una mano espolvoreando algo sobre la comida. Detrás de
la pantalla, desenfocada pero legible como lugar, la escena real que se está grabando
—la misma mano, el mismo plato, el pase de la cocina, azulejo limpio.

La gracia de la foto es que se vean las dos capas: lo que pasa, y lo que la cámara
está capturando de lo que pasa.

ACENTO: el borde de la pantalla de la cámara tiene una marca terracota; es el único
color saturado del encuadre.

MANOS: la mano que espolvorea, vista dos veces —en la pantalla y en la realidad
desenfocada—. No aparece el camarógrafo.

NO INCLUIR: look vintage, retro, analógico o de época, grano de película, viñeta,
viraje sepia o ámbar, desgaste, óxido, polvo, objetos de otra década.
Texto legible, números, iconos de interfaz, indicadores de grabación con
cifras, logotipos de cámara o de restaurante, marcas de agua, rostros, personas de
cuerpo entero, fondo degradado, bokeh de luces de colores, humo, acabado 3D, HDR.
```

---

## Mensaje 3 — IMG-03 · `03-desarrollo-web.jpg` · 1600 × 2000

```
Misma luz, mismo color y mismo acabado digital limpio que la imagen adjunta.
Fotografía documental de oficio, cámara real. Proporción 4:5 vertical, 1600 × 2000 px.

TOMA: Leica SL2 con 35 mm, f/2.8, a 70 cm. Desde arriba y de lado, en diagonal.

ESCENA: una laptop abierta sobre la barra de mármol de un negocio que sigue
operando alrededor. En la pantalla, una página web a medio construir, mostrada como
bloques grises y rectángulos vacíos de distinta altura —la estructura antes del
contenido—, con un solo bloque resuelto en terracota. Al lado de la laptop, una hoja
impresa con el mismo diseño dibujado a mano en lápiz, con una flecha y una corrección.

Detrás, desenfocado, el negocio real: repisas ordenadas, una terminal de cobro, la luz
de la calle entrando.

La foto dice: esto se está construyendo a la medida, aquí, para este negocio.

MANOS: una mano entra desde el borde derecho, apoyada en el trackpad; la otra sostiene
la hoja impresa contra la barra.

ACENTO: el único bloque resuelto de la pantalla, en terracota.

NO INCLUIR: look vintage, retro, analógico o de época, grano de película, viñeta,
viraje sepia o ámbar, desgaste, óxido, polvo, objetos de otra década.
Texto legible, código legible, números, logotipos, interfaces
reconocibles de ningún editor o navegador, marcas de agua, rostros, personas de
cuerpo entero, fondo degradado, bokeh de luces de colores, plantas decorativas,
acabado 3D, HDR.
```

---

## Mensaje 4 — IMG-04 · `04-redes-contenido.jpg` · 1600 × 2000

```
Misma luz, mismo color y mismo acabado digital limpio que la imagen adjunta.
Fotografía documental de oficio, cámara real. Proporción 4:5 vertical, 1600 × 2000 px.

TOMA: Hasselblad X2D con XCD 65 mm, f/5.6, a 50 cm. Cenital, 90° sobre la mesa.

ESCENA: sobre una mesa de madera oscura y maciza, un teléfono en vertical, encendido,
reproduciendo un video de formato vertical: dentro de la pantalla se ve un fotograma
de una cocina en movimiento, con barrido de movimiento real, no una imagen fija. Bajo
el teléfono y saliendo por debajo, una hoja impresa con una cuadrícula de calendario
dibujada a mano, con palomitas y tachones a lápiz en algunas casillas —se nota que se
ha usado varios días, no que se imprimió para la foto.

Alrededor, dos o tres impresiones pequeñas de fotogramas verticales, encimadas y
ligeramente giradas, como quien va escogiendo cuál sirve.

ACENTO: una de las casillas del calendario está marcada con plumón terracota.

MANOS: una mano entra desde el borde inferior y acaba de mover una de las impresiones
pequeñas; el dedo todavía la toca.

NO INCLUIR: look vintage, retro, analógico o de época, grano de película, viñeta,
viraje sepia o ámbar, desgaste, óxido, polvo, objetos de otra década.
Texto legible, números, nombres de días o meses legibles, iconos de redes
sociales, logotipos de ninguna aplicación, contadores de likes o vistas, marcas de
agua, rostros, interfaces reconocibles, fondo degradado, bokeh, plantas decorativas,
acabado 3D, HDR.
```

---

## Mensaje 5 — IMG-05 · `05-pauta-tracking.jpg` · 1600 × 2000

```
Misma luz, mismo color y mismo acabado digital limpio que la imagen adjunta, pero
una toma claramente más oscura: esta es la imagen nocturna de la serie. Fotografía documental de oficio,
cámara real. Proporción 4:5 vertical, 1600 × 2000 px.

TOMA: Leica SL2 con 50 mm, f/2.0, a 80 cm. Altura de ojos, ligeramente de lado.

ESCENA: un cuarto a oscuras, de noche, con dos pantallas encendidas una junto a otra
sobre el mismo escritorio. La de la izquierda muestra una retícula de piezas
publicitarias en miniatura —rectángulos verticales, imágenes diminutas, sin texto
alguno—. La de la derecha muestra la misma página de destino que esas piezas abren,
dibujada como bloques. Entre las dos pantallas, pegado al canto del escritorio, un
post-it con una flecha trazada a mano que va de una a la otra.

Esa flecha es toda la idea: el mismo equipo mira el anuncio y lo que pasa después del
clic. No hay gráficas de resultados.

LUZ: la única fuente es la luz de las dos pantallas, fría y débil, más la línea
terracota del borde inferior de una de ellas. Las sombras se comen la mitad del cuadro.

MANOS: una mano descansa sobre el ratón, entre las dos pantallas, quieta.

NO INCLUIR: look vintage, retro, analógico o de época, grano de película, viñeta,
viraje sepia o ámbar, desgaste, óxido, polvo, objetos de otra década.
Gráficas de barras o líneas, flechas ascendentes, números, porcentajes,
métricas, texto legible, logotipos de plataformas publicitarias, interfaces
reconocibles, marcas de agua, rostros, fondo degradado, bokeh de luces de ciudad,
humo, acabado 3D, HDR, luz azul de película de hackers.
```

---

## Mensaje 6 — IMG-12 · `12-paquetes.jpg` · 1600 × 2000

```
Misma luz, mismo color y mismo acabado digital limpio que la imagen adjunta.
Fotografía documental de oficio, cámara real. Proporción 4:5 vertical, 1600 × 2000 px.

TOMA: Hasselblad X2D con XCD 45 mm, f/8, a 1 m. Cenital, 90° sobre la mesa.

ESCENA: tres entregas del mismo encargo, acomodadas en fila sobre una mesa de madera
oscura, tocándose en los bordes: a la izquierda, un monitor pequeño encendido con un
fotograma de video de un negocio; en medio, una impresión del sitio web de ese mismo
negocio, en bloques; a la derecha, una hoja con un plan de campaña dibujado a mano, en
carriles paralelos que terminan juntos.

Las tres piezas se reconocen como del mismo trabajo: comparten el mismo acento
terracota en un detalle de cada una. Esa repetición es el punto —no son tres
proveedores, es una sola relación de trabajo.

MANOS: una mano entra desde el borde derecho y está acomodando la tercera hoja para
que quede alineada con las otras dos.

NO INCLUIR: look vintage, retro, analógico o de época, grano de película, viñeta,
viraje sepia o ámbar, desgaste, óxido, polvo, objetos de otra década.
Texto legible, números, logotipos, interfaces reconocibles, marcas de
agua, cables, conectores, metáforas de enchufes o engranes, rostros, personas,
fondo degradado, bokeh, plantas decorativas, composición perfectamente simétrica,
acabado 3D, HDR.
```

---

## Filtro antes de aceptar cualquiera

Si la respuesta a alguna es "no", se rehace:

1. ¿Se entiende el servicio **sin leer el título** que va encima?
2. ¿Se ve trabajo ocurriendo, o nada más objetos acomodados?
3. ¿Podría ser de cualquier agencia del mundo, o se nota que es un negocio local?
4. ¿Hay algún texto, número o logotipo legible? (si sí: se rehace, sin discusión)
5. ¿Pertenece a la misma serie que IMG-01 —misma luz, mismo grano, mismo acento?
6. ¿Pesa menos de 400 KB en JPEG calidad 82?
