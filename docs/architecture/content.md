# Contenido e idiomas

Los títulos compartidos y las acciones se traducen en un diccionario por idioma. Los textos específicos viven en la página correspondiente. Una colección permite añadir artículos, proyectos o etapas sin editar la plantilla.

## Distribución propuesta

```text
src/content/
  shared/
    profile.yaml
    education.yaml
    experience.yaml
    skills.yaml
  es/
    global.yaml
    pages/
      home.yaml
      experience.yaml
      now.yaml
      projects.yaml
      blog.yaml
      homelab.yaml
    experience/ntt-data.yaml
    projects/home-lab.md
    blog/first-post.md
    now/YYYY-MM.md
  en/
    global.yaml
    pages/
    experience/
    projects/
    blog/
    now/
```

Replicar la estructura de páginas en inglés. Los nombres de entradas ilustran el formato y no implican publicaciones reales. Usar YAML para datos y Markdown para narrativa. Reservar MDX para una necesidad concreta de componentes dentro de un artículo.

## Dónde cambiar cada texto

| Necesidad | Fuente |
| --- | --- |
| «Proyectos» en menú y título si coinciden | `global.yaml → navigation.projects` |
| Titular distinto, introducción y metadatos propios | `pages/projects.yaml → heading, intro, seo` |
| «Copiar», «Abrir menú», estados y mensajes de error | `global.yaml → actions, accessibility, status, errors` |
| Marca visible y textos recurrentes | `global.yaml → brand, common` |
| Identidad, empresa, fechas, tecnologías y enlaces invariantes | `shared/*.yaml` |
| Puesto, responsabilidades y logros traducidos | `{locale}/experience/{id}.yaml` |
| Título, resumen y cuerpo de una entrada | `{locale}/blog/{id}.md` o su colección equivalente |

Fragmento ilustrativo de `es/global.yaml` y su equivalente en `en/global.yaml`.

```yaml
brand:
  name: albertoph
navigation:
  projects: Proyectos
actions:
  viewResume: Ver mi CV
accessibility:
  openMenu: Abrir menú
```

```yaml
brand:
  name: albertoph
navigation:
  projects: Projects
actions:
  viewResume: View my résumé
accessibility:
  openMenu: Open menu
```

Para renderizar Proyectos, resolver primero el idioma. Usar `page.heading ?? global.navigation.projects` como encabezado, leer la introducción y los metadatos de la página y recorrer los proyectos publicados de ese idioma. Si el título coincide con la navegación, omitir `heading`. Traducir frases completas y formatear fechas y cantidades según el idioma.

## Identidad y publicación

- Usar un ID estable en inglés para vincular datos comunes y traducciones. Por ejemplo, el registro `ntt-data` de `shared/experience.yaml` contiene empresa y fechas. Los dos archivos `experience/ntt-data.yaml` aportan la descripción local. Guardar cifras una vez y derivar de ellas texto y gráficos.
- Para artículos proponer `title`, `summary`, `slug`, `publishedAt`, `draft` y opcionalmente `updatedAt`. El nombre del archivo identifica la entrada entre idiomas. El slug puede traducirse. Los proyectos pueden añadir enlaces y tecnologías. Ahora usa fecha de actualización y resumen para Inicio.
- Ejemplo de pareja de archivos con ID `query-optimization` y slugs `optimizar-consultas` y `query-optimization`. Resolver la traducción por colección e ID. Cambiar solo el prefijo produciría un enlace roto.
- Al compilar, validar con esquemas en `content.config.ts` las claves obligatorias y la paridad de diccionarios, páginas requeridas, fechas, referencias existentes, IDs únicos por idioma y colección, y URL finales sin colisiones. Identificar archivo y campo en cada error. Excluir borradores de listados, rutas, RSS y mapa del sitio.
- Propuesta para entradas sin traducción: ofrecer solo versiones publicadas, sin mezclar idiomas ni enlazar páginas inexistentes. Para páginas principales exigir ambas versiones. Si una colección queda vacía, mostrar el estado localizado.

## Implementación vigente

El español usa la raíz y el inglés el prefijo `/en/`. El enlace de idioma en cabecera conserva la entidad por ID. Cuando falta traducción, se omite. La configuración de `SITE_URL` define el origen de las URL absolutas.

La estructura inicial de este documento ilustra posibilidades de extensión. Los [esquemas efectivos](../../src/content.config.ts) validan YAML y Markdown. La [configuración compartida](../../src/config/site.ts) contiene los datos invariantes del perfil. El [catálogo](../../src/config/catalog.ts) filtra borradores y fechas futuras, comprueba colisiones y asigna traducciones. Los campos específicos de esta versión están en [el README](../../README.md).
