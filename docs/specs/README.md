# Catálogo de requisitos

[MD-01 · Edición en Markdown](markdown.md) amplía WEB-02 y WEB-03.

Esta es la base común para futuras especificaciones. Estado de producto actual en [el índice](../README.md). Cada ID se hereda salvo excepción explícita en la ficha. Los valores exactos viven en [diseño](../design/README.md) y los contratos en [arquitectura](../architecture/README.md).

| ID | Resultado observable | Comprobación mínima |
| --- | --- | --- |
| WEB-01 | Cada versión publicada abre directamente con HTML útil, idioma, título, descripción, un h1 y enlaces reales | Compilar y visitar cada ruta con JS desactivado |
| WEB-02 | Etiquetas y datos proceden del idioma correcto. Las traducciones se unen por ID | Comparar dos idiomas y probar un slug distinto |
| WEB-03 | Un dato obligatorio ausente o una ruta repetida impide publicar | Alterar una copia de datos y comprobar el diagnóstico |
| UI-01 | Firma, paleta, fuentes, jerarquía, márgenes y radio coinciden con la guía | Revisar estilos computados, fuentes cargadas y capturas anchas y estrechas |
| UI-02 | Se distingue acción, enlace y contenido estático sin depender del color | Recorrer con Tab, revisar foco y estados en reposo |
| NAV-01 | Cabecera de seis destinos, estado activo y menú compacto accesible | Abrir, cerrar con Escape, comprobar foco, ampliar y probar sin JS |
| MOT-01 | Escena propia y firma animadas, controles utilizables y geometría estable | Comparar fotogramas y duraciones con la guía |
| MOT-02 | Al solicitar movimiento reducido quedan composición estática y contenido inmediato | Probar al cargar y al cambiar la preferencia con la página abierta |
| MOT-03 | El salto acompaña cambios de sección visibles | Probar enlaces de escritorio, menú móvil, atrás y adelante en la web integrada |
| SYS-01 | Layout, registro, componentes, tokens y contenido se comparten entre idiomas | Inspeccionar árbol, contratos y salida compilada |

## Capacidades previstas

| Área | Requisito específico | Estado |
| --- | --- | --- |
| HOME-01 | Nombre centrado desde el primer fotograma, acceso al CV y resumen de Ahora sincronizado | Diseño de referencia |
| CV-01 | Comparación SQL proporcional y CV imprimible completo | Diseño de referencia |
| NOW-01 | Entrada vigente fechada y coherente con Inicio | Contenido pendiente |
| PROJECTS-01 | Problema, decisión, resultado y enlaces verificables | Contenido pendiente |
| BLOG-01 | Índice vacío honesto o artículos publicados ordenados por fecha descendente | Contenido pendiente |
| LAB-01 | Estado de planificación sin simular disponibilidad | Contenido pendiente |

El [estado de la implementación](website.md) prevalece sobre la planificación inicial. Estas filas no sustituyen las fichas detalladas de cada capacidad. Antes de implementarla, crear su ficha desde [la plantilla](template.md), enlazarla aquí y sincronizar las tareas. Una ficha puede estar definida aunque su implementación siga pendiente.

Ver los [escenarios de las seis secciones y el orden propuesto](sections.md). Cada ficha de ejecución concretará datos, archivos y pruebas para la capacidad que se vaya a construir.

## Comprobación de una entrega

Usar la [matriz de 13 criterios](acceptance.md) y registrar cada resultado en la [plantilla](template.md). La [repetición de los ensayos](retest.md) explica qué se comprobó y qué queda pendiente.
