# Edición en Markdown

**MD-01** · Acordada · Verificada localmente

Migrar páginas y empresas en ambos idiomas conservando las rutas y el diseño de [WEB](website.md). Usar el procesador de Astro para gráficos y desplegables. Comprobar altas en una copia, errores de datos, capturas e impresión.

## Cobertura heredada

Ver [matriz](acceptance.md) y [contrato editorial](../architecture/content.md). Se mantiene la cabecera y el sistema visual de WEB. Las verificaciones de movimiento se refieren a la compilación evaluada y no a ajustes locales posteriores de frecuencia de refresco.

En Chrome se compararon las 16 rutas en ambos anchos (375 y 1440 px), con movimiento reducido y ocultando los lienzos. Coincidieron 30 de 32 capturas. Las dos portadas a 1440 px difirieron en un máximo de una unidad de color en el nombre. Las vistas de impresión coincidieron y cada PDF ocupó una página A4. No se probó una impresora física.

El primer intento de modificar directamente un nodo de título falló. El procesador devuelve un nodo nuevo. Tras limpiar la caché con `npm run build -- --force`, la prueba comprueba la jerarquía y el ancla `#sql`. El muestreo inicial de Inicio leyó solo el fondo. Al medir la capa frontal del cometa se comprobó el movimiento.

| Fila | Contrato | Prueba prevista | Estado | Evidencia |
| --- | --- | --- | --- | --- |
| 01 | WEB-01 | Compilar y abrir las rutas exactas | Verificada | 17 páginas compiladas. Chrome recorrió las 16 rutas a 320, 760 y 1440 px sin errores ni desbordamiento. |
| 02 | WEB-01 | Comparar HTML, metadatos y carga sin JS | Verificada | Chrome comprobó idioma y h1 por ruta y navegación sin JS. Las plantillas conservan los metadatos de WEB. |
| 03 | WEB-02 | Revisar ID común y fuentes localizadas | Verificada | Mismo nombre de archivo por pareja ES y EN. Prueba de alta solo en español en tests/content.test.mjs. |
| 04 | UI-01 | Inspeccionar colores iniciales y registro | Verificada | Capturas y registro de seis paletas sin cambios de diseño. |
| 05 | UI-01 | Medir tipografía a 375 y 1440 px | Verificada | Estilos calculados del CV a 375 y 1440 px. Título IBM Plex Mono 600 de 33,75 y 55 px, cuerpo IBM Plex Sans 400 de 18 px y marca Sora 700. |
| 06 | MOT-01 | Comprobar avance real del SVG y duración | Verificada | Chrome confirmó el avance del reloj del SVG original. Duración sin cambios. |
| 07 | MOT-01 | Comparar fotogramas, posición y tiempos | Verificada | Dos muestras separadas 220 ms de trail o motif en cada sección a 375 y 1440 px. Cambiaron las doce parejas. Periodos de las escenas sin cambios. |
| 08 | UI-02 | Revisar SVG, ubicación activa y foco | Verificada | Cabecera de WEB reutilizada y un destino activo por ruta. |
| 09 | MOT-01 | Verificar seis efectos con foco y puntero | Verificada | tests/browser.mjs contrasta los tiempos de los seis efectos con foco y puntero. |
| 10 | NAV-01 | Probar teclado, cierre, cambio de ancho y sin JS | Verificada | Recorrido de menú con teclado y enlaces sin JS en Chrome. |
| 11 | MOT-02 | Reducir al inicio, en caliente y reanudar | Verificada | Chrome verificó pausa y reanudación del SVG con la preferencia del sistema. |
| 12 | WEB-03 | Provocar clave ausente y colisión de URL | Verificada | npm test comprobó la clave open ausente, la URL duplicada y un gráfico negativo en copia temporal. |
| 13 | SYS-01 | Revisar reutilización, tokens y geometría | Verificada | Plantillas compartidas, estilos de gráfico globales y geometría contrastada con las capturas. |
| Integración | MOT-03 | Probar salto entre destinos visibles e historial | Verificada | Chrome comprobó salto, historial, apertura e impresión. npm test añadió empresa, apartado, actividad y artículo sin tocar plantillas y verificó el mapa del sitio. |
