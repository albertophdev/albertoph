# Web bilingüe de albertoph

**WEB** · Implementación local verificada con Astro y Chrome. El alcance incluye las [seis secciones](sections.md), dos fichas de proyecto en cada idioma y una página 404 en español. Quedan fuera el despliegue, los datos de disponibilidad y la publicación de artículos ficticios.

## Contrato y decisiones

El español ocupa la raíz. El inglés usa `/en/`. El idioma alternativo se muestra en cabecera cuando hay traducción. Se ha tomado albertoph.es como valor configurable. El diseño de partida es la maqueta V2. Los recursos de la aplicación proceden de marca y de las guías originales. La implementación de las escenas adapta los dibujos de Inicio e interiores de esa maqueta.

Inicio comparte el registro de actividad con Ahora. Experiencia mantiene una trayectoria agrupada y un gráfico proporcional. Blog ofrece un estado vacío y RSS. Homelab está en planificación. Los datos de perfil y las traducciones se mantienen según el [README](../../README.md).

## Evidencia local

| Fila | Verificación |
| --- | --- |
| 01 | Build estático de 16 rutas localizadas y una página 404. Las 16 rutas se probaron a 320, 760 y 1440 px. |
| 02 | Idioma, encabezado principal, enlaces internos y acceso a los seis destinos sin JS desde Inicio. |
| 03 | Datos separados en YAML y Markdown. Cambio de idioma entre laboratorio y home-lab por ID. |
| 04 | Registro de seis secciones y revisión de capturas a 375 y 1440 px. |
| 05 | Familias locales y jerarquía revisadas visualmente. Sin auditoría exhaustiva de todas las combinaciones de peso y ancho. |
| 06 | Avance real del reloj SVG. Original conservado y muestreo de fotogramas en compilación. |
| 07 | Lienzos de las seis secciones, órbita centrada y revisión de escenas. No se cronometraron individualmente todos los ciclos. |
| 08 | Seis enlaces, estado activo e iconos originales. |
| 09 | Duraciones de los seis efectos de navegación medidas con foco y puntero. |
| 10 | Menú con Enter, Tab y Escape, retorno del foco y navegación móvil. |
| 11 | Preferencia reducida en carga y cambio en caliente. Reloj del logo detenido y reanudado. |
| 12 | Clave ausente, ruta duplicada, segunda entrada, artículo y borrador probados en una copia temporal. |
| 13 | Plantillas compartidas, registro de paletas y contenido ampliable sin modificar la plantilla. |
| MOT-03 | Píxeles visibles del salto en escritorio, historial atrás, idioma y navegación posterior en móvil. |
| CV-01 | Relación 5/120, desplegable, expansión y restauración en impresión. PDF A4 en español de una página. |

Ejecutar `npm run check`, `npm test`, `npm run build` y `npm run test:browser`. Se corrigió la inicialización de los controles durante el intercambio de página y el cierre del menú al entrar en modo compacto. Las pruebas esperan a la escena de destino antes de simular un nuevo cambio.

## Antes de publicar

Revisar el correo, cargo, fechas y textos personales, la elección de dominio y las preferencias de movimiento. No se ha certificado conformidad WCAG ni realizado una auditoría de rendimiento en dispositivos físicos. Las capturas históricas incluyen un botón de pausa que se omitió por decisión de diseño.
