# Marca y movimiento

## Firma

Un único SVG programable con la geometría 28 · Origen en minúsculas. Mantener los contornos vectoriales. La «a», «alberto» y la cabeza del cometa usan el tono claro de la [sección](README.md). «ph» y el extremo de la cola usan el oscuro. El degradado sigue la estela. La cabeza conserva su color durante toda la vuelta. Firma de texto en Sora 700 a 22 px con espaciado de −0,06 em y monograma de referencia de 66 px.

| Parámetro | Valor guardado |
| --- | --- |
| Desplazamiento horizontal de letras | −17 unidades |
| Inclinación | −20° |
| Vuelta y factor de velocidad delante | 3 s y 3,2× |
| Estela y separación | 60 % del recorrido, separación 0 |
| Radio delantero y grosor delantero | 9 y 12 unidades |
| Radio y grosor traseros vinculados | 4 unidades en el punto más lejano |
| Exponente de afinado | 1,4 |

## Escenas

La portada tiene el movimiento más amplio. En las páginas interiores, la luz se desplaza dentro de un motivo pequeño y las estrellas de fondo permanecen fijas. El movimiento nunca desplaza el texto, el foco ni las zonas pulsables. Las escenas son decorativas. En particular, el pulso del Homelab no representa actividad real de un servicio.

| Sección | Gesto | Ritmo de referencia |
| --- | --- | --- |
| Inicio | El cometa rodea «Alberto» por delante y por detrás. El puntero inclina su recorrido. | Unos 16,5 s por vuelta. El monograma de cabecera conserva sus 3 s. |
| Experiencia | Un destello recorre siete tramos de la constelación. Las estrellas ganan brillo a su paso. | 6 s de ida y 6 s de vuelta. El centelleo de fondo de cada nodo dura 4 s. |
| Ahora | La corona gira. Un punto de luz recorre el borde del eclipse y tres satélites avanzan a distintas velocidades. | Corona de 54 s, oscilación del borde de 18 s, halo de 7 s y satélites de 14, 25 y 38 s. |
| Proyectos | La cortina de luz se pliega en ondas desfasadas. La parte baja concentra el tono menta y la alta se disuelve en violeta. | Ondas de 9, 12 y 18 s. Intensidad de 6 s. |
| Blog | Cuatro meteoros entran en diagonal desde arriba a la derecha y se desvanecen antes de reaparecer. | Recorridos de 4,8, 5,7, 7,2 y 8,1 s. |
| Homelab | Un pulso verde se propaga por los anillos. Dos chorros de partículas salen del núcleo en sentidos opuestos. | Pulso de 3,8 s, partículas de 4 s y oscilación del eje de 12 s. |

En interiores situar el motivo a la derecha del título. Hasta 760 px colocarlo encima del texto con escala máxima de 0,62. En el CV compacto mantenerlo junto a la fecha y título a escala 0,31. Reducir densidad de estrellas detrás del texto.

## Transiciones

- **Entrada** en cascada de 520 ms, desde 20 px por debajo con intervalos de 55 ms. El nombre entra solo por opacidad para conservar el centro de la órbita.
- **Lectura** desde −22 px horizontales durante 500 ms e intervalos de 65 ms. Ambas entradas usan `cubic-bezier(.2,.75,.22,1)`.
- **Salto entre enlaces** durante 500 ms con curva cosenoidal entre centros visibles, origen vertical de 18 px, arco de 23 px, radio 4,6 px y halo 14 px. Estela del 65 % con 70 segmentos, 61 oscuros y ancho de 0,4 a 3,6 px. Interpolar paleta entre el 18 y el 81 % del tiempo. La salida sube 14 px hasta el 48 % y la entrada desde 16 px empieza al 35 %. La maqueta cambia de color directamente. El objetivo es interpolar.
- Omitir el arco en móvil o si falta algún extremo. Con movimiento reducido mostrar todo de inmediato, escenas y marca estáticas, sin cascada, desplazamiento ni efectos de iconos. Mantener foco y estados. Consultar el [ciclo técnico](../architecture/review.md).

## Lucide

Usar cuadrícula 24 × 24, trazo 2,5, extremos redondeados y `currentColor`. Los iconos junto a etiquetas son decorativos. Los controles que solo muestran icono necesitan nombre accesible traducido.


Cada icono reproduce una vez el movimiento elegido y vuelve al reposo. El foco de teclado y el puntero deben ofrecer la misma respuesta. En acciones como copiar y confirmar, la respuesta acompaña al resultado. Con movimiento reducido se mantienen el color, la etiqueta y los indicadores de estado.

### Navegación

| Uso | Icono | Movimiento | Duración |
| --- | --- | --- | ---: |
| Inicio | `house` | Salto | 400 ms |
| Experiencia | `briefcase-business` | Balanceo | 450 ms |
| Ahora | `clock` | Dibujo | 650 ms |
| Proyectos | `folder` | Inclinar | 450 ms |
| Blog | `file-text` | Escribir | 550 ms |
| Homelab | `server` | Separar | 600 ms |

### Acciones

| Uso | Icono | Movimiento | Duración |
| --- | --- | --- | ---: |
| Descargar | `download` | Flecha | 400 ms |
| Correo | `mail` | Enviar | 500 ms |
| Ir al enlace | `arrow-up-right` | Diagonal | 350 ms |
| Copiar | `copy` | Duplicar | 400 ms |
| Confirmar | `check` | Trazar marca | 350 ms |
| Actualizar | `refresh-cw` | Giro | 600 ms |
| Guardar | `bookmark` | Rellenar | 350 ms |
| Siguiente | `chevron-right` | Avance | 350 ms |
| Buscar | `search` | Acercar | 500 ms |
| Enlace externo | `external-link` | Flecha | 400 ms |
| Cerrar | `x` | Cruzar | 300 ms |

### Contenido

| Uso | Icono | Movimiento | Duración |
| --- | --- | --- | ---: |
| Código | `code-xml` | Corchetes | 450 ms |
| Fecha | `calendar-days` | Días | 600 ms |
| RSS | `rss` | Ondas | 550 ms |
| Actividad | `activity` | Barrido | 600 ms |
| Procesador | `cpu` | Núcleo | 500 ms |
| Datos | `database` | Comprimir | 450 ms |
| Equipo | `monitor` | Encender | 850 ms |
| Terminal | `terminal` | Cursor | 550 ms |
