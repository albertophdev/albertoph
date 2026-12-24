---
title: albertoph
summary: Cómo construí mi web personal en Astro, desde las primeras pruebas con el cometa hasta la forma de publicar proyectos y actualizar el CV desde Markdown.
slug: albertoph
publishedAt: '2026-12-24'
link: '/'
action: Volver a la portada
---

La primera idea para albertoph era que la portada funcionase como mi CV. Al empezar a maquetarla me di cuenta de que una de las cosas que más me apetecía contar apenas tenía sitio ahí. ¿En qué estoy trabajando ahora?

Acabé dedicando una página a mi trayectoria y reservé dos espacios en la portada. En uno cuento qué tengo entre manos. En el otro destaco un caso concreto de mi trabajo, como la consulta SQL que pasó de tardar dos minutos a cinco segundos.

## El cometa empezó en el logo

Antes de dibujar la portada probé distintas formas de hacer que una órbita rodease mis iniciales. En las primeras versiones, un punto recorría una elipse completa. Al final decidí que la propia cola del cometa dibujase la órbita. Con una estela más fina al pasar por detrás de las letras, el logo ganaba profundidad incluso a pequeña escala.

Para llevar ese efecto a la portada dividí la animación en dos capas de Canvas, una detrás de mi nombre y otra delante. En la primera carga el cometa a veces pasaba demasiado alto. Estaba calculando su trayectoria antes de que terminase de cargar la fuente. Ahora espero a que esté lista, mido la posición de las letras y vuelvo a calcular la órbita cuando cambia el tamaño de la ventana.

## De las maquetas a los componentes

Usé prototipos interactivos para comparar tipografías, ajustar la velocidad de los iconos y probar transiciones entre páginas. De ahí salió el salto del cometa entre los enlaces del menú. También decidí darle a cada sección su propia paleta y reservar el movimiento más amplio para la portada.

Antes de implementar las pantallas, recogí esas decisiones en una guía de diseño y documenté por separado la arquitectura. Para comprobar si las instrucciones eran suficientes, pedí a varios agentes que construyesen páginas de prueba en carpetas aisladas. Los fallos me sirvieron para precisar detalles como el comportamiento del menú con teclado y la correspondencia entre cada sección y su escena.

## Cómo se construye una página

Esta misma ficha empieza en un archivo llamado `website.md`. Al compilar, Astro lee las colecciones de contenido y valida los campos de cada archivo. El catálogo descarta borradores y entradas con fecha futura, ordena las publicaciones y combina el segmento de la sección con el `slug` de la ficha. Así se obtiene `/proyectos/albertoph/`. Si dos archivos generan la misma dirección, la compilación se detiene e identifica ambos.

Una única ruta de Astro, `[...path].astro`, elige entre cuatro plantillas. La portada y el CV tienen composiciones propias. Las páginas interiores comparten una plantilla y las fichas de proyecto usan la misma que los artículos del blog.

Por encima de ellas, `BaseLayout` reúne la cabecera, los metadatos y el pie. El color y la escena dependen de la sección a la que pertenece la página. Por eso la ficha de mi laboratorio conserva los colores de Proyectos, aunque desde ella puedas entrar en Homelab y ver otra escena.

## Lo que cambió al escribir el CV

En la primera versión guardaba cada apartado de mi experiencia en un campo de YAML. Para añadir un logro tenía que crear otro campo y decidir dónde pintarlo en la plantilla. Al editar el CV unas cuantas veces, acabé pasando a un archivo Markdown por empresa. Ahora basta con escribir un subtítulo y continuar debajo.

Quería conservar el gráfico de la consulta SQL y los desplegables. Para eso amplié el procesador de Markdown con dos bloques, `:::comparison` y `:::details`. En el primero escribo los dos tiempos y la unidad. Al generar la página, el procesador calcula la proporción de las barras. El segundo admite contenido Markdown y se abre al imprimir el CV.

## Qué llega al navegador

Al compilar la web, Astro genera los archivos HTML estáticos en `dist/`. El texto y los enlaces ya están en la página cuando llega al navegador. JavaScript se encarga del menú, las transiciones y el dibujo de las escenas. Al cambiar de página, la web detiene la animación anterior y carga el módulo que necesita la siguiente.

La sección Ahora es donde más aprovecho esta separación. Cuando cambio de proyecto, escribo una actualización y la publico. El texto completo aparece en Ahora y la portada recoge el título y el resumen de ese mismo archivo.
