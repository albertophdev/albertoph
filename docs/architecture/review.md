# Ejecución y revisión

## Ciclo de las escenas

1. Pintar el fondo de la sección en el HTML inicial. Montar la escena activa con sus colores y preferencia de movimiento. Ocultar los lienzos al árbol de accesibilidad y aplicar `pointer-events: none`.
2. En Inicio, medir el nombre y ambos lienzos en las mismas coordenadas tras cargar las fuentes. Repetir al cambiar el tamaño. Antes de la primera medición evitar dibujar una órbita descentrada. Separar cielo y tramo lejano detrás del nombre del tramo cercano que pasa delante. Ajustar el radio en móvil y tratar el puntero como mejora opcional.
3. En interiores, dibujar una vez el cielo fijo por tamaño. Usar semilla estable y precalcular partículas. Animar solo el motivo. Seguir los [ritmos por sección](../design/motion.md).
4. Propuesta de interfaz compartida con `init`, `resize`, `update`, `render` y `destroy`. Usar un único ciclo activo de `requestAnimationFrame`. Como referencia limitar interiores a 30 FPS, el avance a 80 ms y la densidad de píxeles a 2.
5. Con `IntersectionObserver` y `visibilitychange`, detener escenas fuera de vista o en pestañas ocultas. Reanudar desde el instante guardado sin saltos. Al salir, cancelar tareas y retirar observadores y eventos. Evitar duplicados al navegar atrás y adelante.
6. Respetar `prefers-reduced-motion` al cargar y si cambia. Detener también SVG, efectos Lucide y transiciones. Resolver cualquier entrada pendiente dejando el contenido visible.
7. El salto de navegación requiere enlace de origen y destino visibles. Medir ambos antes del cambio y mantener la cabecera estable. Preservar navegación nativa, apertura en pestaña nueva, historial, foco y anclas aunque falle la transición.

## Recursos de referencia

El [SVG original](../design/assets/aph.svg), los [efectos](../design/assets/effects.md), los 24 iconos y las fuentes de `docs/design/assets/fonts/` son referencias locales versionables. Conservar licencias y copiar al árbol de producción solo lo necesario. El código de la web debe compilar sin carpetas hermanas. El prototipo histórico es opcional.

Insertar el SVG de confianza en línea dentro de la firma con `aria-hidden="true"`. Asignar `--aph-claro: var(--accent-light)` y `--aph-oscuro: var(--accent-dark)` para evitar que aparezca el cobre por defecto. Con movimiento reducido detener la animación SMIL del SVG mediante `pauseAnimations()` o generar una versión estática visible. Desactivar solo las animaciones CSS resulta insuficiente.

## Criterios de aceptación para la futura web

- [ ] Verificar compilación, tipos, esquema de contenido, enlaces, traducciones, 404, metadatos y mapa del sitio. Probar una entrada sin traducción y un registro inválido.
- [ ] Comparar las seis secciones con referencias móviles y amplias. Probar 320, 375, 700, 760, 960 y 1440 px, ambos idiomas, textos largos, zoom y cambio de orientación.
- [ ] Probar primera carga sin caché, fuentes lentas, escenas desactivadas, salto de menú, historial, pestaña oculta y cambio de preferencia del sistema.
- [ ] Recorrer con teclado, comprobar Escape y retorno de foco, nombres accesibles, colores forzados y señales en escala de grises. Buscar contraste mínimo de 4,5 a 1 en texto normal y 3 a 1 en indicadores esenciales.
- [ ] Revisar [WCAG 2.2, pausa, detención u ocultación](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) para movimiento automático prolongado. La cabecera acordada omite el botón de pausa. Evaluar cada animación y resolver cualquier necesidad de control o duración antes de publicar. No dar por suficiente la preferencia del sistema.
- [ ] Imprimir el CV y revisar detalles expandidos, cortes de página, cifras y ausencia de decoración. Comprobar el resultado también desde el diálogo nativo.
- [ ] Medir transferencia y fluidez en móvil. Presupuestos propuestos de menos de 75 KB de JavaScript comprimido por página inicial y rendimiento Lighthouse de 95 o más. Medir aparte el SVG y comprobar su aspecto antes y después de optimizar.
- [ ] Revisar datos personales, permisos de publicación, licencias y dominio canónico antes del despliegue. Mantener las referencias de documentación fuera de la salida pública.
