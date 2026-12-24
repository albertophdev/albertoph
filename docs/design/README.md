# Dirección artística

Una misma cabecera, seis cielos. La escala del nombre, el paso del cometa entre las letras y la transición del horizonte al texto identifican la portada. Las interiores ceden espacio a la lectura. Mantener el fondo continuo desde la cabecera, sin recuadro de vídeo ni planeta dominante.

[Escritorio](references/sections.png) · [Móvil](references/sections-mobile.png) · [Sistema visual](system.md) · [Movimiento e iconos](motion.md) · [Arquitectura](../architecture/README.md)

Las capturas conservan el control de pausa de la maqueta. Omitirlo en la web. Las imágenes son material interno de documentación, nunca fondos del sitio.

## Mapa de secciones

El orden de la tabla fija la navegación. La sección determina la paleta, también en las páginas de detalle y en ambos idiomas. No hay selector de color.

| ID | Sección | Paleta | Fondo | Claro | Oscuro | Motivo |
| --- | --- | --- | --- | --- | --- | --- |
| home | Inicio | Noche violeta | #080712 | #EEE9FF | #BDA4FF | Cometa y horizonte |
| experience | Experiencia | Azul | #070D1C | #D5EFFF | #539DFF | Constelación |
| now | Ahora | Cobre | #120C10 | #FEE8B4 | #ED7848 | Eclipse naranja |
| projects | Proyectos | Aurora | #0A0A1A | #A4FFE1 | #A287FF | Cortinas de luz |
| blog | Blog | Glaciar | #0B101B | #F0F6FF | #91A2BF | Meteoros |
| homelab | Homelab | Hacker | #050F10 | #CBFFDC | #00F56A | Púlsar |

Inicio usa texto #F6F3FF, secundario #BDB9D3, apellidos #D2BEFF y líneas #322C49. En interiores partir de #F5F3EE y #D0CEDA para texto principal y secundario. Para separadores mezclar en sRGB 24 % del acento oscuro con el fondo. Comprobar contraste sobre el punto más luminoso de la escena.

## Contenido

### Inicio

[Referencia amplia](references/home.png) · [Referencia compacta](references/home-mobile.png)

Centrar «Alberto» sobre «Pérez Hernández». Presentar en una frase su trabajo en aplicaciones clínicas y servicios públicos. Hacer visibles el acceso al CV y el correo antes del primer desplazamiento en tamaños habituales. Bajo el horizonte, mostrar un resumen enlazado de Ahora y un caso profesional. Usar la misma entrada vigente para el resumen y el detalle.

### Experiencia

[Referencia del CV](references/experience.png)

Fecha a la izquierda y relato de hasta 65 ch a la derecha. Hasta 700 px, fecha encima del puesto. Agrupar prácticas, etapa júnior y puesto actual en NTT DATA sin inventar fechas intermedias. Separar etapas con líneas y agrupar herramientas por familia. Ofrecer detalles desplegables de integraciones e impresión con todos los detalles abiertos, papel claro, sin controles ni cielo.

Para la consulta SQL, mostrar 120 s y 5 s con origen común y longitud proporcional de 5/120. Mantener las cifras legibles sin gráfico. La reducción del 15 al 30 % corresponde al tiempo de desarrollo de módulos con automatización. Explicarla por separado. Verificar los datos antes de publicarlos y omitir el teléfono.

### Páginas auxiliares

- **Ahora** muestra actividad vigente con fecha de actualización. Evitar duplicarla en Inicio.
- **Proyectos** presenta el problema, la decisión y el resultado. Enlazar solo destinos reales.
- **Blog** prioriza lectura, fechas, código y tablas. Si no hay artículos, explicar el estado brevemente.
- **Homelab** empieza en planificación. El púlsar es decorativo. Reservar la disponibilidad para cuando exista una fuente real.

Escribir en primera persona y con ejemplos concretos. Evitar frases genéricas, mosaicos de tarjetas idénticas, porcentajes aislados y filas de insignias. Usar espacio, escala y líneas para agrupar. La composición final de las páginas auxiliares se decidirá con su contenido.
