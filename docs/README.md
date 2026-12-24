# albertoph · Guía de proyecto

La web presenta a Alberto Pérez Hernández, su trayectoria y su actividad actual. Debe permitir llegar al CV desde la primera pantalla y seguir explorando proyectos, artículos y el futuro laboratorio.

**Estado actual** · Planificación y referencias visuales. El repositorio todavía carece de aplicación Astro, comandos de proyecto y despliegue. Los ejemplos describen contratos previstos.

## Cómo usar estos documentos

Leer las dos guías antes de construir. [Diseño](design/README.md) define qué debe percibirse y cómo se interactúa. [Arquitectura](architecture/README.md) define dónde reside cada dato y cómo llega al HTML.

| Tarea | Diseño | Arquitectura |
| --- | --- | --- |
| Componer una página | [Pantallas y paletas](design/README.md) | [Capas y responsabilidades](architecture/README.md) |
| Añadir un control | [Sistema visual](design/system.md) | [Componentes y CSS](architecture/README.md#componentes) |
| Traducir o publicar una entrada | [Criterio editorial](design/README.md#contenido) | [Contenido e idiomas](architecture/content.md) |
| Tocar una escena, el menú o el logo | [Movimiento](design/motion.md) | [Ejecución y pruebas](architecture/review.md) |

## Registro de decisiones

| Estado | Decisión | Consecuencia |
| --- | --- | --- |
| Acordado | Generación estática con Astro, marca albertoph | Mantener el proyecto centrado en esta web. |
| Acordado | Dirección espacial V2, tema oscuro, sin fotografías | La portada violeta y Ahora cobre sustituyen el reparto inicial. La impresión es clara. |
| Acordado | Cabecera con enlaces e iconos en escritorio y menú compacto en móvil | Omitir el botón de pausa que aún aparece en las capturas. Conservar movimiento reducido. |
| Acordado | Componentes comunes, Lucide y fuentes locales | Aplicar el mismo lenguaje de interacción en las seis secciones. |
| Acordado | Código en inglés, comentarios y documentación en español | Mantener los identificadores independientes del texto visible. |
| Acordado | Español e inglés, diccionario global por idioma y contenido por página | Separar interfaz, textos editoriales y registros repetibles. |
| Propuesto | Generación estática, TypeScript estricto, CSS nativo, colecciones y datos compartidos por ID | Base para iniciar la implementación. Los nombres y contratos concretos se pueden ajustar al validarlos. |

## Decisiones que siguen abiertas

- Antes de cerrar el selector, definir dónde aparece y qué ocurre si falta una traducción. La propuesta está en [contenido](architecture/content.md).
- Antes de publicar, revisar contenido real, vigencia de puestos, cifras y contacto. Las cuatro páginas auxiliares muestran ejemplos de composición.
- Antes de activar movimiento continuo en producción, revisar accesibilidad y duración según el [plan de revisión](architecture/review.md).

Las guías temáticas contienen los valores vigentes. Las imágenes documentan la composición. Los prototipos históricos y sus configuraciones de prueba quedan fuera de la aplicación. Registrar aquí los cambios de criterio y retirar las instrucciones obsoletas de la guía afectada.

## Desarrollo guiado por especificaciones

Consultar el [catálogo de requisitos](specs/README.md), la [plantilla](specs/template.md) y el [procedimiento para ampliar la web](architecture/extend.md). Cada cambio debe relacionar intención, plan, tarea, criterio y evidencia. Los ensayos locales quedan fuera de la aplicación.

La [auditoría de dos implementaciones aisladas](specs/trials.md) recoge los fallos encontrados y los controles añadidos a AGENTS.md. Las aplicaciones de ensayo no forman parte del producto.

La [segunda auditoría](specs/retest.md) añade ensayos de corrección y ampliación. Para implementar otra página, usar la [matriz de aceptación](specs/acceptance.md) y la plantilla actualizada.
