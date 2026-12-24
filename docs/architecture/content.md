# Editar contenido en Markdown

Trabaja en `src/content/es/` para español o `src/content/en/` para inglés. Conserva el nombre del archivo al traducirlo. El español se publica en la raíz y el inglés bajo `/en/`. Para previsualizar ejecuta `npm run dev`. La publicación estática se actualiza al volver a compilar.

## Dónde editar

| Archivo | Qué controla |
| --- | --- |
| `global.yaml` | Menú, marca, botones comunes, impresión, etiquetas del gráfico y mensajes de interfaz. |
| `pages/home.md` | Presentación y llamada al CV. El cuerpo ocupa la columna de trabajo junto a Ahora. |
| `pages/experience.md` | Formación y herramientas. El cuerpo se muestra bajo el título de habilidades. |
| `experience/*.md` | Un archivo por empresa, orden descendente por inicio y desempate por nombre de archivo. |
| `pages/now.md` y `now/*.md` | Introducción fija y última actualización publicada. Inicio toma el título y el resumen de esa actualización. |
| `pages/blog.md` y `pages/projects.md` | Introducción antes del listado. El campo `empty` solo se muestra si está vacío. |
| `blog/*.md` y `projects/*.md` | Un archivo por artículo o proyecto, con página propia y enlace automático desde el listado. |
| `pages/homelab.md` | Estado y cuerpo del laboratorio. |

Las seis páginas principales requieren versión en ambos idiomas. Una nueva sección de navegación requiere [registrar su ruta y diseño](extend.md). Para añadir un apartado a una página existente basta escribir un título `##` y su contenido tras el segundo delimitador `---`. Se admite texto, listas, enlaces, código y los bloques de esta guía.

La cabecera entre delimitadores usa YAML. Conserva los campos existentes, incluida la descripción para buscadores. Añadir una clave arbitraria no crea contenido visible. El título principal lo genera la plantilla. El procesador ajusta los subtítulos cuando el cuerpo se inserta bajo otro título.

## Añadir una empresa

Crea, por ejemplo, `experience/example.md`. Usa meses en formato AAAA-MM. Omite `endDate` o usa `null` para el empleo actual. Para un empleo terminado, indica un mes igual o posterior al inicio.

```md
---
company: Empresa de ejemplo
position: Software Engineer
startDate: 2024-06
endDate: null
---

Breve descripción del trabajo.

## Integraciones

Responsabilidades y resultados.

## Otro apartado

- Primer logro
- Segundo logro
```

Conserva `{#sql}` en el encabezado del caso clínico de NTT DATA aunque traduzcas o cambies su título. Inicio y Blog enlazan a ese identificador. Usa identificadores distintos para otras anclas.

## Publicar una entrada

Crea `blog/first-post.md`. Usa la misma estructura para proyectos y actualizaciones. Si el directorio todavía no existe, créalo. Sustituye la fecha por la de publicación y quita el borrador cuando esté listo.

```md
---
title: Mi primer artículo
summary: Lo que aprendí preparando mi laboratorio.
slug: primer-articulo
publishedAt: '2026-01-15'
draft: true
---

Primer párrafo.

## Lo que aprendí

Contenido completo del apartado.
```

El nombre del archivo vincula traducciones y el slug admite letras minúsculas sin tildes, cifras y guiones. Puede variar por idioma. Si falta traducción, se omite el cambio de idioma para esa entrada. Las fechas futuras según UTC y los borradores quedan fuera de rutas, listados, RSS y mapa del sitio. A igual fecha, gana el nombre de archivo mayor en orden alfabético.

## Botones de los archivos Markdown

En la cabecera, `action` define el texto y `link` el destino exacto. Por ejemplo, para enlazar desde Ahora a la ficha de la web usa estos campos.

```yaml
action: Ver el proyecto
link: '/proyectos/albertoph/'
```

Para volver a Inicio usa `/` en español o `/en/` en inglés. La ficha inglesa está en `/en/projects/albertoph/`. Se admiten rutas desde la raíz, anclas entre comillas como `'#sql'` y direcciones HTTP o HTTPS completas. Si cambias un slug, actualiza sus enlaces. En artículos, proyectos y actualizaciones puedes quitar ambos campos para ocultar el botón.

En Inicio, los tres botones editoriales proceden de `pages/home.md`, `pages/now.md` y `pages/experience.md`. El botón del listado vacío del Blog se configura en `pages/blog.md`. Conserva ambos campos en esas cuatro páginas.

## Bloques reutilizables

Escribe cada delimitador en una línea independiente. El título entre corchetes es opcional en el gráfico y obligatorio en el desplegable.

```md
:::comparison[Tiempo de respuesta]
before: 120
after: 5
unit: s
:::

:::details[Detalles técnicos]
Admite **Markdown** y listas.

- Revisar índices
- Medir tiempos
:::
```

Ambas cantidades deben ser números no negativos y al menos una positiva. La barra mayor ocupa el ancho disponible. La unidad es texto. Los rótulos se leen de `global.yaml`. Los desplegables usan HTML nativo. En Experiencia se abren por defecto y en las demás secciones empiezan cerrados. Al imprimir el CV se expanden y después recuperan su estado.

## Contratos de implementación

[Esquemas](../../src/content.config.ts) y [catálogo](../../src/config/catalog.ts) validan datos y rutas. [El procesador](../../src/config/editorial.mjs) transforma los nodos Markdown durante la compilación. La identidad y el contacto permanecen en [site.ts](../../src/config/site.ts). Revisa las fechas y las cifras en ambas traducciones cuando cambien. Ejecuta las [comprobaciones del proyecto](../../README.md) antes de publicar.

En desarrollo, Astro vigila `src/config/editorial.mjs`. Al guardarlo recarga la configuración y usa la huella del archivo para renovar el módulo y el HTML de las colecciones. No hace falta ejecutar una compilación manual. Una vista previa de `dist/` sí exige volver a compilar.
