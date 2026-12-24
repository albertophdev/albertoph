# Cómo ampliar la web

## Elegir el nivel

| Necesidad | Cambios |
| --- | --- |
| Otro artículo o proyecto | Añadir registros locales con ID común. El listado y la ruta de detalle se generan desde la colección. |
| Página secundaria, por ejemplo archivo del Blog | Añadir una definición de página con ID propio, sección padre, rutas y textos. Heredar paleta y escena. Mantener intactos los seis destinos. |
| Nueva sección principal | Ampliar SectionId y sections.ts, orden, icono, tema, escena, traducciones y mapa visual. Verificar espacio de cabecera en ambos idiomas. |
| Nuevo idioma | Ampliar Locale, diccionario, páginas requeridas, validadores, rutas, formatos y enlaces alternativos. |

## De la ficha a la entrega

1. Crear la [ficha](../specs/template.md) y enlazarla en el catálogo. Indicar fecha, origen de datos y qué se reutiliza. Definir qué ocurre sin datos, sin JS y sin traducción.
2. Modelar página con `id`, `section`, `paths` e ID del registro si procede. La clave lógica combina tipo, ID e idioma. Respetar el [contrato editorial](content.md). Mantener la estrategia de prefijos en una función común.
3. En compilación, validar campos y referencias, excluir borradores y generar un índice de rutas. Normalizar barras finales, detectar colisiones también entre páginas y colecciones e informar de ambos orígenes. Asociar traducciones por ID, ordenar por fecha con ID como desempate y derivar enlaces de ese índice.
4. Componer la ruta con la plantilla, datos, controles y escena comunes. La página secundaria hereda tema y sección activa. Usar `aria-current="page"` solo en la URL exacta y `aria-current="location"` para la sección padre de un detalle. Marcar como decorativos los SVG que acompañen texto.
5. Probar ruta directa, vuelta al listado, teclado y traducciones. Revisar 320, 375, 700, 760, 960 y 1440 px, ambos lados de los umbrales afectados, fuentes locales y preferencia de movimiento. Comprobar la salida pública y actualizar la ficha con evidencia por ID.

Ejemplo de archivo del Blog con ID `blogArchive`, sección `blog`, segmentos locales `blog/archivo` y `blog/archive`. Traducir el título propio en `pages/blogArchive.yaml`. Mantener el enlace del menú en la raíz del Blog. Una colección vacía debe conservar título, explicación y retorno al Blog. El ejemplo no añade una ruta al producto.
