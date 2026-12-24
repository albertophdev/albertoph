# Matriz de aceptación de páginas

Cada fila exige evidencia. El objetivo es cumplir las trece. Registrar los casos no ejecutados y los parciales como pendientes. Usar los valores de [sistema](../design/system.md), [marca y movimiento](../design/motion.md) y [contenido](../architecture/content.md).

| ID | Condición de entrega |
| --- | --- |
| 01 | Compilación limpia. Carga directa de cada URL sin error de consola, recurso ausente o desbordamiento. |
| 02 | ES y EN tienen lang, título, descripción, h1 y retorno localizados. El contenido y los enlaces son utilizables sin JavaScript. |
| 03 | Textos de interfaz en global.yaml y editoriales en archivos de contenido por idioma. Una entidad con ID común. No incrustar traducciones ni destinos en la plantilla. |
| 04 | El registro de paleta de la sección alimenta fondo, texto, acentos, escena y firma desde el primer HTML. |
| 05 | Contrastar familia, peso real, tamaño, interlineado y espaciado de título, navegación, marca y cuerpo con la guía en móvil y escritorio. Verificar los WOFF2 cargados. |
| 06 | Firma con aph.svg original en línea animado, variables de color y texto bicolor. Confirmar que avanza y conserva la vuelta de 3 s. |
| 07 | Escena visible integrada en la composición, con movimiento efectivo y los periodos de su sección. Probar dos fotogramas. |
| 08 | Seis enlaces con Lucide original en línea de 18 px y trazo 2,5. Estado activo correcto. |
| 09 | Cada Lucide responde al foco de teclado y al puntero con su efecto y tiempo de effects.json. Adaptar el código de effects.md, conectar los eventos y verificar que se ejecuta. |
| 10 | En móvil abrir menú con Enter, comprobar seis opciones, ocultar al cerrar, devolver foco con Escape, cerrar al salir o pulsar fuera y restablecer al ampliar. Mantener acceso sin JS. |
| 11 | Preferencia de movimiento al cargar y en caliente. Congelar también SMIL. Detener efectos en curso, mantener contenido visible y reanudar al desactivar la preferencia. |
| 12 | Compilar dos copias inválidas o ejecutar el mismo validador real con entradas alteradas. Registrar error de clave con archivo y campo, y error de ruta con URL y ambos orígenes. |
| 13 | Plantillas, cabecera, registro de secciones, CSS global y tokens reutilizables. Pasar la sección como dato. Aplicar geometría, foco, márgenes y radio acordados. |

Vincular filas 01–03 y 12 con WEB, 04–05 y 08 con UI, 06–07, 09 y 11 con MOT, 10 con NAV y 13 con SYS. Añadir los escenarios propios, incluida la interacción de los desplegables. En integración comprobar también el salto entre secciones.

## Casos que requieren revisión manual

- Abrir una captura de cada extremo de ancho. Comprobar que la escena respeta los márgenes de lectura y que la firma real conserva los colores. Medir también subtítulos y acciones interiores.
- Para un proyecto o artículo de colección, probar otra entrada temporal. Para una página secundaria registrada individualmente, verificar la navegación de la sección padre y su tema.
- Probar una clave de la nueva página y una colisión que la incluya. Repetir las pruebas de las páginas existentes. Anotar en la ficha los defectos encontrados en el primer intento, las correcciones y el resultado final.
- Si la prueba usa contenido ficticio, identificarlo visiblemente y mantenerlo fuera de producción.
