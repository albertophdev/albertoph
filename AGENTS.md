# Instrucciones para trabajar en albertoph

## Antes de escribir código

Lee [la matriz de aceptación](docs/specs/acceptance.md) y utiliza la [plantilla con las filas preparadas](docs/specs/template.md). Crea o actualiza tú mismo la ficha dentro de la tarea. Si la ficha no existe, continúa con la plantilla y rellena la evidencia conforme avances. Trabaja hasta verificar las trece filas aplicables. Un primer candidato puede fallar. En ese caso corrige y vuelve a comprobar antes de cerrar.

Cuando aún falten las piezas compartidas, constrúyelas en este orden dentro del alcance autorizado.

1. Registro con los seis destinos y rutas localizadas. Diccionarios en `src/content/es/global.yaml` y `src/content/en/global.yaml`. Un archivo de contenido por idioma y entidad, unido por ID. Validador para claves y colisiones con pruebas negativas.
2. Una ruta dinámica para ambas versiones. En Astro, importar el constructor de rutas desde un módulo dentro del alcance de getStaticPaths. Cuando el segmento padre también se traduce, generar el camino completo con `[...path].astro`. Contrastar las URL de salida con las pedidas, carácter por carácter.
3. BaseLayout, cabecera compartida, una única lista de navegación, hoja global con tokens y paleta por sección. Usar los archivos de `docs/design/assets/`. Insertar aph.svg y los seis SVG Lucide originales en línea. Respetar el orden del mapa de secciones y los efectos de effects.json y aplicar la lógica de effects.md al recibir foco y puntero. Evitar redibujar los iconos o sustituir el monograma por texto.
4. Escena elegida por la sección madre, controles y contenido específico. El tema de una ficha de proyecto se hereda de Proyectos, incluso si su contenido trata de otro motivo visual.
5. Compilar, verificar HTML, ejecutar las dos pruebas negativas y revisar en navegador. Si otra persona prueba el navegador, comunicarle el candidato compilado y continuar con las demás validaciones. Registrar los resultados de la revisión y corregir las desviaciones.


## Ciclo obligatorio de implementación y corrección

1. Traduce la ficha a una lista de comprobaciones antes de construir. Incluye la [matriz de aceptación](docs/specs/acceptance.md). Considera pendientes las filas que aún carezcan de evidencia.
2. Trabaja por bloques. Implementa primero los datos y la plantilla compartida, después identidad y navegación, por último escena, efectos y comportamiento. Comprueba el resultado al terminar cada bloque.
3. Ejecuta las pruebas disponibles. Para cada fallo, localiza la causa, corrige el código y repite la prueba y las comprobaciones relacionadas. Si una prueba falla por el entorno, intenta una vía válida alternativa y continúa en paralelo con las comprobaciones independientes.
4. Si la revisión de navegador la realiza otro agente, entrega una versión candidata con las pruebas locales completas. Al recibir resultados, reproduce y corrige todas las desviaciones dentro del alcance, vuelve a compilar y solicita una nueva verificación. Mantén la ficha en curso hasta contar con evidencia.
5. Finaliza cuando cada criterio aplicable esté verificado o exista un bloqueo concreto documentado con los intentos realizados. Una limitación de tiempo autoimpuesta, la dificultad de un requisito o un build exitoso no justifican abandonar acciones pendientes. No reduzcas el alcance ni alteres las pruebas para obtener un resultado favorable.

## Reglas del proyecto

1. Lee [el índice y las decisiones pendientes](docs/README.md). Antes de implementar una pantalla consulta tanto [diseño](docs/design/README.md) como [arquitectura](docs/architecture/README.md). Sigue sus enlaces para la tarea concreta.
2. Respeta el alcance del encargo. En planificación, limita los cambios a los documentos solicitados. Para cambios de aplicación, parte del árbol existente y consulta el README para ejecutar las verificaciones.
3. Usa inglés para código, nombres de archivo, identificadores, claves y clases. Escribe comentarios, documentación y README en español. Los textos visibles proceden del idioma activo.
4. Si cambia un acuerdo, actualiza en la misma tarea la guía responsable, sus implicaciones en la otra guía y el registro del índice. Identifica las propuestas pendientes. Si una captura contradice una decisión escrita, sigue la decisión y señala la diferencia.
5. Comprueba los criterios aplicables del [plan de revisión](docs/architecture/review.md). Informa de lo verificado y de lo pendiente. Evita publicar información de contacto, credenciales o datos de terceros sin autorización.
6. Revisa el estado y las diferencias de Git, incluidos archivos nuevos. Resume el cambio y sugiere un mensaje convencional si procede. Antes de preparar un commit, muestra qué incluirías y pregunta. No incluyas cambios previos sin confirmar ni ejecutes un commit sin autorización expresa para ese commit. Las pruebas rutinarias no requieren commits.

## Flujo de trabajo guiado por especificaciones

- Identifica la especificación que cubre la tarea en [el catálogo](docs/specs/README.md). Lee sus criterios junto con [sistema visual](docs/design/system.md), [movimiento](docs/design/motion.md), [contenido](docs/architecture/content.md) y [revisión](docs/architecture/review.md). Abre la referencia visual relevante en ambos tamaños.
- Prioridad del proyecto, dentro de las instrucciones aplicables, de mayor a menor: encargo actual, acuerdos vigentes, especificación de la página, ejemplos históricos. Documenta cualquier excepción local y su alcance. Una prueba aislada nunca cambia las decisiones de producción por sí sola.
- Para una capacidad nueva, empieza con la [plantilla](docs/specs/template.md). Define objetivo, límites, contratos, casos comprobables e incógnitas. Anota después el plan y las tareas. Para corregir una capacidad existente, enlaza el criterio afectado y añade una prueba de regresión.
- Antes de editar identifica el tipo de página, el origen de sus datos y las piezas reutilizables. Usa [la receta de extensión](docs/architecture/extend.md). No conviertas una entrada en una sección ni dupliques componentes por idioma.
- Si falta un dato editorial, conserva un estado vacío honesto. Si una decisión de producto sigue abierta, mantenla explícita y configurable. En ensayos registra el supuesto local. Evita fijar dominios, contenido personal o políticas de publicación sin acordarlos.
- Aísla las pruebas solicitadas en su propia carpeta. No alteres el prototipo ni otras pruebas. Mantén fuera de Git dependencias, credenciales, salidas de compilación y perfiles de navegador.
- Verifica cada criterio por ID con una prueba, captura o inspección reproducible. Distingue aprobado, fallido, pendiente y fuera de alcance. Un build correcto cubre la compilación, no acredita el aspecto ni la interacción.
- Al entregar, resume cambios, comandos ejecutados, resultados y desviaciones. Evita declarar una capacidad completa si quedan criterios obligatorios sin comprobar. Mantén separados el estado de especificación y el de implementación.

## Comprobaciones obligatorias para una página

Una ficha local añade criterios a los comunes. Solo el alcance acordado puede excluirlos. No declarar una excepción para justificar una omisión propia. Si falta infraestructura, implementa la parte común mínima dentro del alcance autorizado o declara el criterio bloqueado. En un ensayo aislado, conserva la misma calidad de marca, interacción, datos y accesibilidad.

Antes de renderizar, comprueba los siguientes puntos.

- **WEB-02 y SYS-01**. Una plantilla por tipo de página y un registro lógico por entidad. Las dos versiones nacen de los datos. No crear un archivo Astro por idioma con objetos de traducción ni enumerar enlaces manualmente. El idioma visible y la URL pueden estar en español. Los identificadores y archivos de código se escriben en inglés.
- **UI-01 y NAV-01**. Montar la cabecera común completa, con SVG original, texto bicolor, seis Lucide, indicador de ubicación y menú compacto. Extraer colores del registro. Evitar fijar la sección dentro de BaseLayout. Cargar el peso real de cada fuente y comprobar el tamaño computado. Aplicar los márgenes de la tabla y el único radio de 12 px.
- **MOT-01 y MOT-02**. Incluir la escena de la sección, la firma y los efectos individuales de [Lucide](docs/design/assets/effects.md). Un fondo del color correcto solo cubre la paleta. Comprobar primero que hay movimiento real y después que se detiene. Verificar por separado CSS, animaciones del SVG y scripts.
- **WEB-03**. Probar en una copia que una clave ausente y una colisión de URL fallan por la razón prevista. Una salida distinta de cero por un error de entorno no verifica estos casos.
- **Entrega**. Usar la [matriz de revisión](docs/specs/README.md) completa. Anotar por separado los fallos, las pruebas parciales y los criterios sin ejecutar. Si otra persona o agente hace la revisión, incorporar su resultado. No confundir la especificación de una prueba con evidencia de haberla superado.

Para una página nueva empieza por la cabecera, los datos y la composición común. Revisa una versión estrecha y otra amplia antes de concluir los detalles. Comprueba después las dos traducciones y el estado vacío o de error pertinente.

## Comprobaciones al ampliar una web existente

- Empieza por una página hermana que ya funcione y registra su comportamiento antes de tocar nada. Reutiliza sus componentes comunes. Añade la página o entrada desde los registros. Vuelve a probar las rutas anteriores junto a las nuevas.
- Si la ruta representa una colección, añade en una copia una segunda entidad con otro ID y slugs distintos. Debe generar páginas sin editar el cargador ni la plantilla. Verifica que la entidad de prueba no aparece en la salida final.
- Cuando uses Astro, comprueba los datos durante la generación estática, no solo en el servidor de desarrollo. Una ruta relativa a un módulo compilado puede apuntar al directorio temporal de compilación. Usa el cargador de contenido o resuelve las fuentes desde la raíz del proyecto. Verifica cada ruta y el contenido resultante.
- Inspecciona la escena a 375 y 1440 px. Comprueba dirección de avance, orientación de la estela, legibilidad, posición respecto al texto y periodos reales. Un cambio entre fotogramas solo confirma actividad. En una animación de ida y vuelta el periodo comprende ambos tramos.
- Compara también los elementos interiores con la guía. Verifica subtítulos, desplegables, destinos, foco, iconos y separación entre acciones. Una cabecera correcta no valida el resto de la página.
