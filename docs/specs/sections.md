# Especificación funcional de las seis secciones

**Estado** · Base para planificación. Implementación pendiente. Cada sección hereda los [criterios comunes](README.md) y el [mapa de diseño](../design/README.md). Los casos siguientes concretan la verificación. Los comportamientos sin referencia previa son propuestas, especialmente la selección de entradas, orden y estados vacíos.

## Inicio

Objetivo de HOME-01. En la primera visita reconocer a Alberto y encontrar CV y correo. Componer la firma, presentación, órbita, resumen de actividad y caso destacado desde el perfil, la página localizada y referencias por ID.

- HOME-02. Dada una carga sin caché, al aparecer la órbita debe rodear el nombre medido. Al cambiar el ancho no debe atravesar los controles ni quedar desplazada. Comparar el primer fotograma y el posterior a cargar las fuentes.
- HOME-03. Al sustituir la actividad vigente la portada y Ahora deben mostrar el mismo registro tras compilar. Si falta, ocultar el extracto y mantener acceso a Ahora.
- HOME-04. Si falta un dato de contacto autorizado, evitar enlaces vacíos. Antes de publicar verificar el destino del CV y el correo aprobado.

## Experiencia

Objetivo de CV-01. Leer una trayectoria cronológica en pantalla e imprimirla completa. Combinar el registro común de empresa y fechas con descripciones y resultados locales.

- CV-02. Con los datos de referencia, medir la relación de las dos barras con tolerancia de un píxel. Confirmar que el texto expresa ambas cifras incluso sin estilos.
- CV-03. Al imprimir desde el navegador con un detalle cerrado, todo su contenido debe figurar en papel. Recuperar la apertura previa al terminar. Probar también el botón de impresión.
- CV-04. A 700 px la fecha precede al puesto. A 701 px ocupa su columna. Comprobar orden de lectura, ausencia de teléfono y fechas de etapas sin inventar.

## Ahora

Objetivo de NOW-01. Leer la actividad vigente y saber cuándo se actualizó. Seleccionar por idioma el último registro publicado cuya fecha no sea futura. Desempatar por ID ascendente. Mantener la fecha de calendario al formatear.

- NOW-02. Con una entrada anterior, una vigente y un borrador posterior, deben coincidir la vigente y el resumen de Inicio.
- NOW-03. Sin registros publicables mostrar un estado traducido. Evitar actividad simulada o fechas generadas en cada compilación.

## Proyectos

Objetivo de PROJECTS-01. Examinar casos y abrir un detalle con contexto, decisión y resultado verificable. Compartir la identidad entre idiomas y traducir título, slug, resumen y cuerpo.

- PROJECTS-02. Al añadir una ficha publicada, el listado y el detalle se generan sin tocar una plantilla. Solo el enlace explícito abre el detalle. El texto sigue siendo seleccionable.
- PROJECTS-03. Si falta repositorio o demostración, omitir la acción correspondiente. Un proyecto en planificación presenta un objetivo identificado como tal. Evitar resultados ficticios.
- PROJECTS-04. Cambiar de idioma entre slugs distintos conserva el proyecto. El enlace de vuelta apunta al índice de su idioma.

## Blog

Objetivo de BLOG-01. Encontrar y leer publicaciones. Derivar el listado, los detalles y el RSS de los mismos registros publicables. Mantener las rutas de archivos secundarios independientes de las de artículos.

- BLOG-02. Al compilar dos entradas válidas y un borrador, mostrar solo las dos publicadas en orden descendente. Mantener el borrador fuera del RSS y de las rutas.
- BLOG-03. Con código ancho o tablas extensas a 320 px, limitar el desplazamiento horizontal al bloque. Si hay acción de copiar, confirmar solo tras éxito y permitir selección manual ante error.
- BLOG-04. Sin artículos mostrar una explicación localizada. Si un slug invade una ruta reservada, fallar la compilación indicando ambos orígenes.

## Homelab

Objetivo de LAB-01. Explicar el estado real del laboratorio. La primera entrega solo requiere contenido editorial. La disponibilidad en vivo exige una especificación aparte.

- LAB-02. En planificación, con o sin red, mostrar texto e icono informativos. El pulso decorativo no expone métricas, porcentajes ni indicadores de servicio.
- LAB-03. Inspeccionar HTML y recursos públicos antes de publicar para excluir direcciones privadas, secretos o topología sensible. No consultar servicios del laboratorio desde el navegador durante esta fase.

## Plan de implementación propuesto

1. Crear la estructura mínima, el índice bilingüe, validadores y pruebas negativas de WEB-01 a WEB-03.
2. Construir la cabecera y los componentes junto a una primera página interior. Verificar UI, NAV, SYS y reducción de movimiento.
3. Añadir los registros de Experiencia y Ahora. Validar CV y NOW. Implementar después los listados, detalles y estados vacíos de PROJECTS, BLOG y LAB.
4. Integrar Inicio al disponer de fuentes reales para sus extractos. Probar HOME y el salto MOT-03 entre todas las secciones.
5. Completar la [revisión de publicación](../architecture/review.md). Recoger resultados por ID en cada ficha. Dejar fuera del índice público cualquier página aún sin validar.
