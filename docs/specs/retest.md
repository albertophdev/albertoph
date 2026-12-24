# Repetición de los ensayos de implementación

El objetivo era dejar como máximo dos incumplimientos por página de la [matriz de 13 criterios](acceptance.md). Se cuentan también las filas parciales y sin comprobar. Una ejecución interrumpida o una compilación fallida se registra como intento fallido. No puede puntuar como página verificada.

## Método

Se conservaron los escenarios de la [primera auditoría](trials.md). Cada participante recibió una carpeta propia. El revisor comprobó el código, los estilos y los resultados en Chrome local. Las dos páginas usan español e inglés. Se comprobaron cargas a 320, 375, 700, 760, 960, 961, 1024, 1200 y 1440 px, más una carga a 375 px sin JavaScript por idioma. Son 20 cargas por página en cada pasada completa.

Se midieron las seis respuestas de Lucide con teclado y puntero (400, 450, 650, 450, 550 y 600 ms), el avance del SVG de tres segundos y el estado de las animaciones al activar y desactivar movimiento reducido. Se contrastaron dos fotogramas y se revisaron las capturas. El menú se probó con Enter, Escape, clic exterior, salida del foco y cambio de ancho. También se inspeccionaron los destinos, el estado activo, el HTML y los diagnósticos del validador.

Los destinos raíz, el salto entre secciones, el dominio y RSS quedaron fuera del ensayo. Los resultados son locales y posteriores a revisión. No equivalen a una validación de producción ni demuestran que un agente vaya a acertar siempre a la primera.

## Intentos y correcciones

- **Archivo de Blog, GPT-6.2 Sol**. Partió de la documentación y los recursos. Se corrigió el sentido de la estela y se añadió la entrada en cascada. La segunda comprobación pasó las 20 cargas y las pruebas negativas de campo y colisión. Resultado de 13/13.
- **Visor orbital, GPT-6 Luna desde cero**. En un intento generó el segmento inglés en la URL española. En otro falló la lectura de YAML durante la compilación. Hubo interrupciones y se necesitó intervención del revisor. No se validó una implementación independiente de Luna desde cero.
- **Visor orbital, GPT-6.1 Sol desde cero**. Se corrigieron las seis paletas del registro, el motivo Aurora, la marca y la lectura de la colección. Se probaron un detalle desplegable con teclado y ratón, un campo ausente, una colisión y un segundo proyecto temporal bilingüe. Se verificó que el cambio del cargador mantuvo intactos los archivos compilados visibles. Resultado de 13/13 tras las correcciones.
- **Ampliación de Blog con GPT-6 Luna**. Se creó una copia aislada de la implementación validada del Blog. Luna incorporó una ficha ES/EN conservando el archivo. Tras revisar una primera aurora superpuesta al texto se corrigieron composición y periodos, estilos de subtítulos, desplegable y aviso de caso ficticio. Se verificaron las cuatro rutas, las cuatro pruebas negativas y 40 cargas de regresión finales sin errores ni desbordamiento. Resultado de 12/13 en Proyectos. El registro individual y el condicional por ID requieren editar código al añadir más proyectos. Queda pendiente el criterio 13 para una colección extensible.

## Resultado por criterio después de revisión

| Fila | Archivo · 6.2 Sol | Proyecto · 6.1 Sol | Ampliación · Luna |
| --- | --- | --- | --- |
| 01 Compilación y cargas | Pasa | Pasa | Pasa |
| 02 ES/EN y acceso sin JS | Pasa | Pasa | Pasa |
| 03 Separación del contenido | Pasa | Pasa | Pasa |
| 04 Paleta | Pasa | Pasa | Pasa |
| 05 Tipografía | Pasa | Pasa | Pasa |
| 06 Firma animada | Pasa | Pasa | Pasa |
| 07 Escena y periodos | Pasa | Pasa | Pasa |
| 08 Lucide | Pasa | Pasa | Pasa |
| 09 Efectos de iconos | Pasa | Pasa | Pasa |
| 10 Menú móvil | Pasa | Pasa | Pasa |
| 11 Reducción y reanudación | Pasa | Pasa | Pasa |
| 12 Pruebas negativas | Pasa | Pasa | Pasa |
| 13 Reutilización y ampliación | Pasa | Pasa | Parcial |

## Conclusión

Las dos implementaciones de Sol alcanzaron el umbral tras revisión. Luna lo alcanzó al ampliar una base común. No se debe atribuir el resultado solo a las instrucciones. También influyeron el código disponible, las pruebas y las correcciones dirigidas. La versión consolidada de la guía recoge lo aprendido en distintas rondas. No ha habido una prueba ciega adicional de esa redacción exacta.

Al construir la aplicación, priorizar una base común comprobada y un cargador de colecciones. Ningún ejemplo de estos ensayos está aprobado para publicación.
