# albertoph

Web personal de Alberto Pérez Hernández en Astro. Se genera en español e inglés con seis secciones, proyectos, artículos en Markdown, CV imprimible y escenas de Canvas y SVG.

[Pendientes del proyecto](docs/pending.md)

## Desarrollo local

Usar Node 24.24.0 y npm. Desde la raíz del repositorio ejecutar `npm ci` y `npm run dev`. Para revisar la salida estática ejecutar `npm run build` y después `npm run preview`.

| Comando | Resultado |
| --- | --- |
| `npm run check` | Diagnósticos de Astro y TypeScript |
| `npm test` | Validación de contenido y generación de rutas en copias temporales |
| `npm run build` | Páginas y mapa del sitio en `dist/` |
| `npm run test:browser` | Prueba del último build en Chrome instalado. Admite `CHROME_PATH` para otro ejecutable compatible |

## Editar la web

- La configuración de secciones, rutas, paletas y datos del perfil está en [site.ts](src/config/site.ts). El español se sirve en la raíz y el inglés en `/en/`.
- La interfaz se traduce en `src/content/{es,en}/global.yaml`. Los textos propios de cada sección están en `pages/` dentro del idioma. Usa un `.md` por empresa en `experience/` y títulos `##` para añadir apartados. Consulta la [guía de edición y bloques especiales](docs/architecture/content.md).
- Para publicar un artículo, crear `src/content/es/blog/mi-entrada.md`. El nombre del archivo identifica la traducción en inglés. Mantener el mismo nombre en ambos idiomas y traducir el slug. Para proyectos usar `projects/` y para actividad actual usar `now/`. La última entrada de actividad publicada alimenta también Inicio.
- Las entradas con fecha futura o con `draft: true` quedan fuera de la salida pública. Volver a compilar para actualizar la selección.

Ejemplo de borrador de artículo.

```markdown
---
title: Cómo medí una consulta
summary: Comparación de dos planes de ejecución.
slug: medir-una-consulta
publishedAt: '2026-12-24'
draft: true
---

Texto del artículo.
```

## Publicación

Ejecutar `npm ci` y `npm run build`. Astro genera el sitio estático en `dist/`. Comprobar el resultado con `npm run preview` y publicar el contenido de `dist/` en el alojamiento estático. Definir `SITE_URL` durante la compilación si el dominio canónico difiere de `https://albertoph.es`. Revisar correo, cargo y cifras antes de publicar. Las fuentes y sus licencias son locales. Los iconos y el SVG maestro se importan en compilación desde `docs/design/assets/`.

Consultar [la guía](docs/README.md), [la ficha de entrega](docs/specs/website.md) y [las instrucciones para agentes](AGENTS.md).
