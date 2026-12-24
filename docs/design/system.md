# Sistema visual

## Cabecera

Mantener la firma enlazada a Inicio a la izquierda y la navegación arriba a la derecha, en el flujo normal. Referencia de escritorio de 92 px de alto. Usar una única lista con el orden del [mapa de secciones](README.md). Mostrar texto e icono de 18 px con 8 px de separación. Doble subrayado y `aria-current="page"` para la página actual.

Cuando deje de caber la lista, pasar a menú compacto. Probar desde 960 px y ajustar con ambos idiomas. Botón de 44 px con tres líneas que pasan a X en 180 ms. Lista vertical a la derecha, 6 px bajo la cabecera, hasta 262 px de ancho, radio de 12 px y desplazamiento interno si falta altura. Filas de 48 px como mínimo con separación de 12 px entre icono y texto. Atenuar el fondo y marcar la sección activa con una verificación.

Traducir el nombre del botón según la acción de abrir o cerrar. Sincronizar `aria-controls`, `aria-expanded` y visibilidad. Cerrar al elegir, pulsar fuera, abandonar la cabecera con Tab, repetir la acción o pulsar Escape. Escape devuelve el foco al botón. Retirar del orden de foco los enlaces ocultos. Restablecer el estado al ampliar. Sin JavaScript mantener accesibles los enlaces.

## Tipografía

Los tamaños se expresan en píxeles de referencia, el interlineado como multiplicador y el espaciado en em.

| Uso | Clase | Familia | Peso | Tamaño | Interlineado | Espaciado |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| Nombre en portada | `.aph-hero` | Sora | 700 | hasta 172 | 1.04 | -0.078 |
| Título de CV y página secundaria | `.aph-title` | IBM Plex Mono | 600 | 55 | 1 | -0.05 |
| Subtítulos | `.aph-sub` | IBM Plex Sans | 600 | 32 | 1.15 | -0.03 |
| Navegación | `.aph-nav` | IBM Plex Sans | 500 | 15 | 1.4 | 0 |
| Botones y enlaces | `.aph-button` | Sora | 500 | 15 | 1 | 0 |
| Párrafos de inicio | `.aph-body` | IBM Plex Sans | 400 | 16 | 1.5 | 0 |
| Texto de artículos | `.aph-article` | IBM Plex Sans | 400 | 16 | 1.5 | 0 |
| Fechas y etiquetas | `.aph-meta` | IBM Plex Mono | 500 | 12 | 1.5 | 0.05 |
| Bloques de código | `.aph-code` | JetBrains Mono | 400 | 15 | 1.5 | 0 |
| Código en línea | `.aph-inline` | IBM Plex Mono | 600 | 15 | 1.5 | -0.05 |
| Citas | `.aph-quote` | IBM Plex Sans | 500 | 21 | 1.5 | 0 |
| Tablas | `.aph-table` | JetBrains Mono | 400 | 16 | 1.5 | 0 |

Las clases históricas identifican usos. Al implementar, usar nombres en inglés. Cargar Sora, IBM Plex Sans, IBM Plex Mono y JetBrains Mono en WOFF2 local con sus licencias. Ajustar los títulos al ancho disponible. Los apellidos miden el 46,2 % del nombre. El cuerpo del CV usa IBM Plex Sans 400 a 18 px con interlineado 1,5. Fechas y etiquetas en mayúsculas y cifras tabulares en tablas.

### Excepciones de composición de la V2

Aplicar la fila más específica. Una portada de sección y una página de detalle pueden compartir paleta y tener jerarquías distintas.

| Contexto | Ajuste |
| --- | --- |
| Nombre de Inicio | Sora 700, `min(13.9vw, 172px)`, hasta 700 px usar `18.5vw`, color #FAF8FF |
| Apellidos | 0,462 em del nombre, interlineado 1,16, espaciado −0,06 em y margen superior 0,17 em |
| Presentación de Inicio | IBM Plex Sans 400, `clamp(17px, 1.52vw, 20px)`, interlineado 1,45 y ancho 47 ch. Hasta 700 px usar 16 px y 34 ch |
| Portadas de Ahora, Proyectos, Blog y Homelab | Sora 700, `clamp(44px, 6.6vw, 86px)`, interlineado 1, espaciado −0,07 em y margen inferior 42 px. Columna de hasta `min(56%, 60ch)`. Hasta 760 px usar todo el ancho, reservar 185 px arriba al motivo y 28 px debajo del título |
| CV y páginas secundarias | IBM Plex Mono 600 de hasta 55 px, reducir en columnas estrechas y permitir salto de línea. Mantener el título fuera del área de la escena |
| Cabecera | 92 px de referencia, 74 px en compacto. Hasta 375 px reducir la firma a 18 px y el símbolo a 48 px. En tamaños mayores, firma a 22 px y símbolo de 66 px con separación de 6 px |

Para nuevas páginas secundarias se propone `clamp(28px, 9vw, 55px)` para el título y `clamp(22px, 7.3vw, 32px)` para subtítulos. Revisar textos largos en ambos idiomas. Evitar ocultar desbordamientos a costa de cortar texto.

Declarar fuentes locales con `font-display: swap`. Sora y JetBrains Mono cubren pesos 100–800, IBM Plex Sans 100–700 e IBM Plex Mono tiene archivos separados para 500 y 600. Usar cursivas solo si existe el recurso correspondiente.

## Qué se puede pulsar

En reposo, con la pantalla en escala de grises y sin ratón, debe quedar claro qué hace cada elemento. El contorno cerrado y contrastado identifica un control. Las superficies de lectura se distinguen por el fondo y el espacio.

| Elemento | Aspecto en reposo | Comportamiento |
| --- | --- | --- |
| Acción principal · Guardar nota | Fondo de acento oscuro de la sección, texto del color de página, verbo e icono opcional | Ejecuta la acción prioritaria. Una como máximo por grupo de decisión. |
| Acción secundaria · Copiar SQL | Fondo transparente, borde continuo de 1 px, texto claro | Ejecuta otra operación en el mismo contexto. |
| Acción temporalmente desactivada | Borde discontinuo de 1 px, fondo de panel y texto secundario legible | Sin activación ni respuesta al pasar el ratón. Explicación visible junto al control. |
| Enlace · Leer el plan | Texto claro y subrayado de 2 px con separación de 0,22 em | Lleva a una URL, archivo o ancla. La firma de cabecera es la única excepción al subrayado. |
| Desplegable · Cómo lo conseguí | Fila entre separadores, título y chevrón a la derecha | Se pulsa toda la fila del título. El chevrón gira 90° al abrir. |
| Campo editable | Fondo profundo, borde continuo y etiqueta encima | Permite escribir. La indicación de formato queda debajo. |
| Tarjeta · Proyecto | Fondo suave, sin perímetro, sombra ni elevación | Se puede seleccionar el texto. Solo se activan los controles explícitos de su interior. |
| Nota destacada · Plan del laboratorio | Caja de lectura con franja izquierda de 4 px, título e icono contextual | Permanece quieta. Un enlace dentro mantiene su subrayado. |
| Estado o categoría · En planificación | Icono y texto breve sin cápsula, flecha ni borde | Informa. Si permite filtrar se convierte en un botón con estado de selección. |
| Código y datos | Bloque profundo, texto monoespaciado. Tablas con líneas horizontales finas | Se puede seleccionar el contenido. Copiar tiene su propio botón. |

**Ejemplo de portada.** En «Ahora», el panel del homelab puede decir «En planificación» y contener «Leer el plan». El primero describe el estado y el segundo lleva al detalle. Para un CV ya publicado, «Descargar CV (PDF)» es un enlace al archivo. «Generar PDF» sería un botón si la web lo crea al pulsarlo.

Usar controles desactivados solo cuando ayude a entender el siguiente paso. Explicar cómo habilitarlos, por ejemplo «Selecciona una entrada para exportarla». Para una función futura basta con un estado informativo. Evitar acciones ficticias, enlaces vacíos y explicaciones que solo aparezcan al pasar el ratón.

## Geometría y alineación

**Radio único de 12 px** para botones, campos, tarjetas, notas y bloques de código, también cuando se anidan. Sin píldoras ni radios distintos por sección. Las líneas, filas y el código dentro de una frase conservan esquinas rectas. Los trazos del logo y de Lucide mantienen su geometría original.

| Ancho disponible | Margen lateral mínimo | Interior de panel | Entre secciones | Columnas |
| --- | ---: | ---: | ---: | ---: |
| Menos de 600 px | 16 px | 16 px | 32 px | 1 |
| 600–719 px | 24 px | 24 px | 48 px | 1 |
| 720–959 px | 24 px | 24 px | 48 px | 2 |
| Desde 960 px | 32 px | 24 px | 48 px | 2 |

- Centrar la página hasta 1120 px. Cabecera, títulos y bordes exteriores comparten eje. En artículos, centrar título, texto, notas y código en una columna de hasta 65 ch.
- Usar pasos de 4 px. Separar icono y texto 8 px, controles hermanos 12 px y tarjetas 16 px. Alinear las acciones al pie de tarjetas contiguas. Permitir que los grupos salten a otra línea.
- En notas, mantener 16 px arriba y abajo. Dibujar la franja hacia dentro para conservar el mismo inicio de texto que en una tarjeta.
- Botones con Sora 500 a 15 px, interior de 12 px vertical y 16 px horizontal. Icono Lucide de 18 px. Reservar 44 × 44 px como mínimo a controles independientes. Los enlaces en un párrafo siguen la línea de texto.

## Superficies y estados

| Uso | Valor |
| --- | --- |
| Panel, código o campo | `#2C2B32`, `#19191F` |
| Contorno de control | 1 px `#94929F` |
| Error | `#FFACA5` |
| Foco, enlaces y acciones | Tonos claro y oscuro de la [paleta de sección](README.md) |

- **Puntero.** Mano sobre acciones disponibles, cursor de escritura en campos y cursor normal sobre contenido. El botón se aclara en 150 ms y el enlace engrosa su subrayado a 3 px. Al pulsar, el botón adopta el fondo de texto principal. Nada se desplaza.
- **Teclado.** Contorno exterior claro de 3 px separado 3 px del control. Mantenerlo completo y visible, incluso dentro de una tarjeta. Revisar también el modo de colores forzados.
- **Selección.** Doble subrayado en la página activa. En un botón con dos estados, mantener el nombre, rellenar el icono y comunicar el resultado con texto. La selección debe seguir siendo visible al retirar el puntero.
- **Espera y resultado.** Mostrar «Guardando…» durante la operación, evitar envíos duplicados y confirmar el resultado junto al control. Si falla, conservar los datos y ofrecer «Reintentar». Respetar movimiento reducido.
- **Validación.** Mantener la etiqueta visible. Añadir borde de error y un mensaje concreto con la corrección. Enviar el foco al primer campo inválido.


## Contenido editorial

Los [bloques Markdown](../architecture/content.md) heredan la paleta y la tipografía de la sección. El gráfico conserva el orden anterior y posterior, los valores visibles y la escala proporcional común. Es informativo. El desplegable conserva el indicador de apertura, el foco y la apertura con teclado. En el CV, los títulos de apartados se subordinan a la empresa y las barras deben seguir siendo legibles en impresión.
