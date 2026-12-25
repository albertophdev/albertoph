---
title: 'Spec-Driven Development en la práctica: así construí albertoph'
summary: Pedí a varios agentes que construyesen páginas de mi web en carpetas aisladas. Quería averiguar cuánto de lo que tenía en la cabeza había conseguido dejar por escrito.
publishedAt: '2026-12-25'
slug: spec-driven-development-albertoph
---

Una de las primeras cosas que aprendí construyendo esta web es que hay una forma estupenda de conseguir que todas las animaciones se detengan cuando el usuario activa el movimiento reducido. Basta con olvidarse de programarlas.

Eso fue lo que encontramos al revisar una de las páginas de prueba. Activamos la preferencia del sistema, miramos la pantalla y, efectivamente, allí no se movía nada. Tampoco se había movido nada antes.

Tuve que añadir a la documentación de mi web personal una instrucción que, hasta ese momento, me habría parecido bastante absurda.

> Comprobar primero que hay movimiento real y después que se detiene.

Para explicar por qué acabé escribiendo eso en un archivo llamado `AGENTS.md` tengo que volver al principio, cuando lo único que quería era tener una página donde colgar mi CV.

## Una web personal y unas cuantas órbitas

La idea era sencilla. Quería que alguien pudiese entrar en mi web, hacerse una idea de a qué me dedico y ver en qué estoy trabajando últimamente. También quería un sitio donde escribir de vez en cuando y, más adelante, enseñar qué tengo montado en casa cuando consiga poner en marcha mi homelab.

Empecé pidiéndole a un agente que me propusiese cómo presentar todo aquello. Las primeras maquetas me gustaron tan poco que decidí parar y empezar por algo bastante más pequeño. El logo.

Probamos con una A, con AP, con las tres iniciales en minúsculas y hasta con una p y una h orbitando alrededor de la a. En algún momento le pedí que desplazase las letras un poco hacia la izquierda. Me quedé con un desplazamiento de −17.

Recuerdo ese número porque explica bastante bien cómo acabé diseñando el resto de la web. Si me hubiesen preguntado al empezar dónde quería colocar las letras, difícilmente habría contestado «a −17». Con un control que podía arrastrar y diez variantes delante, tardé muy poco en decidirlo.

Hicimos lo mismo con la inclinación de la órbita, el grosor de la estela y la velocidad del cometa al pasar por delante de las letras. En mitad de esas pruebas se me ocurrió que podíamos quitar la elipse y dejar que fuese la propia cola del cometa la que dibujase la órbita.

Cuando llegamos a la tipografía, ya tenía bastante claro qué pedirle al agente. Quería poder leer un párrafo, ver una tabla y jugar con un bloque de código mientras cambiaba las fuentes. Para elegir los iconos necesitaba verlos en el menú, pasar el ratón por encima y probar cuánto debía durar cada animación.

Aquellos prototipos me ayudaron a tomar decisiones. El siguiente problema fue acordarme de todas.

## Lo que sabía el agente que llevaba horas hablando conmigo

Si en mitad de la conversación le pedía al agente que aplicase a otra página «el salto entre enlaces», sabía a qué me refería. Habíamos probado varias transiciones, descartado unas cuantas y elegido una en la que el cometa salta de un icono del menú al siguiente.

Imaginad ahora que mañana abro una conversación nueva y escribo esto.

> Añade una página de detalle de proyecto. Sigue el diseño del resto de la web.

¿De dónde saca el agente cuánto dura el salto? ¿Qué color tiene que usar si el proyecto trata sobre mi homelab, pero la página pertenece a Proyectos? ¿Qué ocurre si abro la página directamente y no hay un enlace anterior desde el que saltar?

A esas alturas ya tenía respuestas para muchas de esas preguntas. Estaban repartidas entre mensajes, prototipos y decisiones que solo se entendían si habías visto la versión anterior.

Ahí empecé a trabajar con *Spec-Driven Development*. En este proyecto lo apliqué de una forma bastante concreta. Antes de encargar una implementación, intentaba dejar por escrito qué debía hacer la página, qué decisiones compartía con las demás y cómo iba a comprobar el resultado.

## Qué dejé por escrito

Separé la documentación de diseño de la de arquitectura. Si quiero cambiar la tipografía de los artículos, sé dónde buscar. Si quiero averiguar por qué dos proyectos han acabado intentando publicar la misma URL, también.

Esta es una parte de la estructura que acabó teniendo el repositorio.

```text
AGENTS.md
docs/
├── design/
│   ├── system.md
│   ├── motion.md
│   └── assets/
├── architecture/
│   ├── content.md
│   ├── extend.md
│   └── review.md
└── specs/
    ├── acceptance.md
    └── template.md
```

En `AGENTS.md` recogí el recorrido que debía seguir un agente al empezar una tarea. Qué guías consultar, cómo identificar la especificación que correspondía a la página y qué tenía que revisar antes de darla por terminada.

Una de las partes que más trabajo me dio fue decidir cuándo podía considerar que algo funcionaba. Por ejemplo, en una captura de móvil puedo comprobar que el botón del menú está donde quiero. Para saber si puedo usarlo con el teclado, tengo que hacer algo más.

| Acción | Resultado esperado |
| --- | --- |
| Abrir el menú con Enter | Aparecen los seis destinos. |
| Pulsar Escape | El menú se cierra y el foco vuelve al botón. |
| Abrirlo y ampliar la ventana | La navegación de escritorio queda disponible. |
| Cargar la página sin JavaScript | Los enlaces siguen siendo accesibles. |

Este tipo de comprobaciones acabó en una matriz de 13 criterios. Algunos se podían revisar leyendo el HTML. Otros requerían abrir un navegador. Y había unos cuantos para los que lo más útil era romper algo a propósito.

## ¿Podría construir la página otro agente?

Antes de empezar con la implementación definitiva, decidí poner a prueba la documentación. Pedí a otros agentes, incluidos modelos más pequeños, que construyesen dos páginas en carpetas independientes. Cada uno recibió una copia de las guías y los recursos de diseño.

Una de las tareas consistía en crear un archivo del blog cuando todavía no había artículos. Me interesaba ver qué hacía el agente cuando faltaba precisamente el contenido que daba sentido a la página.

La otra era una ficha para un visor orbital ficticio. Tenía que parecer una página de Proyectos, compartir la navegación y permitir volver al listado. El visor era una excusa para probar la plantilla sin tener que inventarme experiencia profesional.

En la primera ronda, ambas implementaciones compilaron. Entre las dos pasaron por 40 cargas en Chrome, contando distintos anchos de pantalla y las comprobaciones sin JavaScript. No detectamos desbordamientos horizontales ni errores al cargar los recursos solicitados.

Ninguna de las dos cumplía todos los criterios.

En el blog, el agente había conseguido que cuatro meteoros cruzasen la pantalla con los periodos previstos. Sin embargo, faltaban las animaciones de los iconos y algunos textos se habían quedado escritos directamente en la plantilla. Al revisar el código vimos también que el layout compartido daba por hecho que siempre estábamos en el Blog.

La ficha del visor tenía otro problema. El agente había creado dos archivos de Astro con los textos y los enlaces de cada versión escritos a mano. En móvil se veían los seis enlaces del menú a la vez. Y en esa página fue donde nos encontramos con la animación que nunca llegó a moverse.

## La segunda vuelta

Después de revisar los fallos, añadí la matriz a la plantilla de trabajo. También documenté las excepciones tipográficas de las maquetas y pedí que cada criterio tuviese alguna evidencia. Si no habíamos podido comprobar algo, quedaba pendiente.

Para las animaciones empezamos a comparar fotogramas. En el caso de la firma, comprobamos que avanzaba el reloj del SVG. Después activamos el movimiento reducido, comprobamos que se detenía y volvimos a desactivarlo para ver si se reanudaba.

Para los errores de contenido hicimos dos cambios en copias temporales. Primero quitamos un campo obligatorio. Después dimos a dos entradas la misma dirección. En el segundo caso quería que el error me dijese qué dos archivos tenía que abrir para arreglarlo.

Me alegré de haber insistido en eso el día que copié la ficha de mi laboratorio para crear la de [Orbit Agents](/proyectos/orbit-agents/) y me dejé el mismo `slug` en los dos archivos. Astro me devolvió este mensaje.

```text
URL duplicada /proyectos/laboratorio/:
es/projects/orbit-agents y es/projects/home-lab
```

Había acabado reproduciendo yo mismo una de las pruebas que les había puesto a los agentes.

## Los resultados, con la letra pequeña

Mi objetivo para la segunda ronda era que quedasen como máximo dos criterios pendientes por página. Contábamos tanto los incumplimientos como las comprobaciones parciales o sin realizar.

| Ensayo | Resultado tras la revisión |
| --- | --- |
| Archivo del blog con GPT-6.2 Sol | 13 de 13 |
| Visor orbital desde cero con GPT-6 Luna | Sin implementación independiente validada |
| Visor orbital desde cero con GPT-6.1 Sol | 13 de 13 |
| Ampliación del blog con GPT-6 Luna | 12 de 13 |

Hay un detalle importante en esa tabla. Los resultados incluyen correcciones. Para llegar al 13 de 13 del blog hubo que cambiar el sentido de la estela y añadir la entrada en cascada. En el visor, uno de los intentos de Luna generó una ruta en el idioma equivocado y otro falló al leer el YAML.

El resultado que más me interesó fue el último. Le dimos a Luna una copia aislada del blog que ya habíamos validado y le pedimos que añadiese una ficha de proyecto. Esta vez tenía una cabecera, una navegación y unos estilos que podía reutilizar.

Tras corregir una aurora que se superponía al texto y varios detalles de presentación, quedó un criterio a medias. Para añadir un segundo proyecto todavía había que editar el código y añadir una condición para su identificador.

Si solo hubiese abierto la ficha en el navegador, probablemente habría dado el trabajo por terminado. Bastó con preguntarme qué tendría que hacer para publicar el proyecto siguiente.

Las tareas eran distintas, hubo intervención del revisor y en el último ensayo el agente partía de código que ya funcionaba. Tampoco repetí la prueba a ciegas con la versión final de las instrucciones. Con esos resultados puedo explicar qué falló y qué cambié. Me costaría mucho defender que una guía mejor escrita explica por sí sola la diferencia entre los intentos.

## La versión que estás leyendo

Para la implementación definitiva pedí al agente principal que volviese a las guías y a las maquetas originales. El código de los ensayos se quedó en sus carpetas. Una de las decisiones que sí me llevé fue que añadir un proyecto debía ser tan sencillo como escribir un archivo.

Puedes ver cómo quedó siguiendo el recorrido de este artículo. Empieza en `src/content/es/blog/spec-driven-development.md`. En la cabecera escribo el título, el resumen, la fecha y el `slug`. Debajo escribo el texto que estás leyendo.

Al compilar, Astro valida esos datos. El catálogo filtra los borradores y las publicaciones futuras, calcula las rutas y comprueba que no se repitan. La ruta `[...path].astro` selecciona la plantilla de artículo, que también utilizan los proyectos. La sección de origen determina la paleta y la escena que ves de fondo.

El CV tardó algo más en llegar a ese punto. En la primera versión, cada responsabilidad tenía su propio campo de YAML. El día que quise añadir un apartado nuevo me encontré haciendo justo lo que había penalizado en el último ensayo. Tenía que abrir la plantilla.

Ahora tengo un archivo Markdown por empresa. Para añadir un apartado escribo un título y sigo debajo. Para el gráfico de rendimiento que aparece en [Experiencia](/experiencia/#sql) escribo esto.

```md
:::comparison[Tiempo de respuesta de la consulta]
before: 120
after: 5
unit: s
:::
```

Y el mismo bloque funciona aquí, dentro de un artículo.

:::comparison[Tiempo de respuesta de la consulta]
before: 120
after: 5
unit: s
:::

## La prueba que me faltaba

También hubo fallos después de dar la web por terminada. Le pedí al agente que dejase abierto por defecto un desplegable del CV. Me dijo que estaba hecho y que lo había comprobado. Abrí la página en mi equipo y seguía cerrado.

Había comprobado la versión compilada. Yo estaba viendo el servidor de desarrollo, que seguía sirviendo el HTML anterior. El procesador de Markdown había cambiado, pero el archivo de contenido seguía siendo el mismo. Al mirar qué enviaba el servidor vimos que la etiqueta llegaba al navegador sin el atributo `open`.

Acabamos haciendo que Astro vigilase también el archivo del procesador y utilizase su huella para invalidar la caché. Desde entonces, cuando leo que una comprobación ha pasado, me interesa saber sobre qué versión se ha hecho.

¿Volvería a dedicarle tanto tiempo a las especificaciones de una web personal? Depende de la parte. Para elegir una órbita volvería a pedir el deslizador. Para decidir si una plantilla de proyectos está terminada, pediría que alguien intentase publicar un segundo proyecto.

Y para comprobar si se puede publicar una entrada del blog sin tocar una sola línea de Astro, ya tenía pendiente escribir esta.
