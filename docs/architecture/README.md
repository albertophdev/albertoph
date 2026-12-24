# Arquitectura de la web

Astro genera la web estática en `dist/`. El proyecto usa HTML estático, TypeScript estricto y CSS nativo. Limitar el JavaScript del navegador a interacciones y animaciones. El contenido, los enlaces y el CV deben poder leerse desde el HTML inicial.

## Aplicación actual

La ruta `src/pages/[...path].astro` selecciona Home, Experience, Interior o Article. BaseLayout comparte la cabecera, los metadatos y el pie. Los estilos comunes viven en `src/styles/global.css` y los componentes añaden sus estilos locales. `src/scripts/client.js` instala los controles al intercambiar el DOM y libera los anteriores. `scene.js` carga solo el módulo de dibujo necesario. El registro de rutas, perfil y paletas vive en `src/config/site.ts`. El SVG maestro se optimiza durante la compilación en `src/config/brand.ts`.

## Estructura prevista para ampliar la aplicación

```text
src/
  assets/          brand/ fonts/ icons/
  components/      brand/ layout/ ui/ content/ scenes/
  layouts/         BaseLayout.astro PageLayout.astro ArticleLayout.astro
  sections/        home/ experience/ now/ projects/ blog/ homelab/
  config/          site.ts sections.ts palettes.ts icons.ts motion.ts
  content/         shared/ es/ en/
  content.config.ts
  pages/
  scripts/         navigation/ motion/ scenes/
  styles/          global.css reset.css tokens.css base.css layout.css utilities.css
  types/
  utils/
```

1. **Datos**. Validar las [colecciones](content.md) en la compilación. Resolver idioma, sección, rutas publicables y referencias antes de renderizar.
2. **Rutas**. Los archivos de `pages/` generan las URL y seleccionan la composición. Mantener rutas reales compatibles con recarga, historial y enlaces directos. Los fragmentos de la maqueta solo sirven para anclas dentro de la página.
3. **Plantillas**. `BaseLayout` prepara idioma, metadatos, CSS global, cabecera, contenido principal y pie. `PageLayout` compone la escena y el encabezado por sección. `ArticleLayout` añade la columna de lectura, fecha y cuerpo. Inicio puede usar su cabecera editorial propia sin duplicar la navegación.
4. **Secciones**. Las piezas propias de cada página reciben datos preparados. Ejemplo de Inicio con `Hero`, `NowSummary` y `FeaturedWork`. Reutilizar la misma entrada de Ahora y las mismas cifras de Experiencia.
5. **Cliente**. Cargar solo el módulo de la escena activa y los controles necesarios. Si falla la animación, conservar navegación y contenido. Ver [ejecución y revisión](review.md).

## Contratos de referencia

```ts
type Locale = 'es' | 'en'
type SectionId = 'home' | 'experience' | 'now' | 'projects' | 'blog' | 'homelab'

interface SectionConfig {
  id: SectionId
  paths: Record<Locale, string>
  icon: keyof typeof icons
  theme: keyof typeof palettes
  scene: keyof typeof scenes
  order: number
  visible: boolean
}

interface PageContext {
  locale: Locale
  section: SectionConfig
  title: string
  description: string
  alternates: Partial<Record<Locale, string>>
}
```

Ejemplo conceptual. Los registros de iconos, paletas y escenas se definirán en la implementación. `sections.ts` vincula cada ID del [mapa visual](../design/README.md) con su configuración. Generar desde ahí los destinos de cabecera y enlaces internos. El diccionario aporta la etiqueta. `visible` controla la navegación, mientras la publicación de contenido depende de su estado editorial.

## Componentes

| Nivel | Ejemplos | Responsabilidad |
| --- | --- | --- |
| Marca y estructura | Brand, Header, Navigation, Footer | Aplicar marca, destinos y estado activo |
| Interfaz común | Button, Link, Icon, IconButton, Notice, Status, Accordion, Card | Semántica, interacción, foco y variantes |
| Contenido | ProjectCard, ArticleCard, ExperienceEntry, CodeBlock | Presentar un registro mediante piezas comunes |
| Escenas | HomeOrbit, Constellation, Eclipse, Aurora, Meteors, Pulsar | Decoración aislada del contenido |

Crear las piezas según las necesite una pantalla. `Button` recibe tipo, variante, estado y etiqueta. `Link` requiere destino. `IconButton` requiere nombre accesible. `Card` es un contenedor de lectura. Pasar etiquetas traducidas desde el contexto de la página. Mantener la semántica del [sistema visual](../design/system.md) incluso cuando dos controles compartan estilo.

## CSS y temas

- Importar `global.css` una vez en la plantilla base. Declarar el orden de capas `reset, tokens, base, layout, components, utilities`. Encapsular los estilos propios en cada componente dentro de su capa. Evitar reglas globales que dependan del orden de montaje.
- Los tokens definen escala tipográfica, espacios, radio, foco y movimiento. Los componentes consumen variables semánticas como `--surface`, `--text`, `--accent-light`, `--accent-dark` y `--focus`.
- Mantener valores de ejecución en `palettes.ts`. Generar las variables CSS por tema desde ese registro y compartir los valores con SVG y Canvas. Incluir `lang`, `data-section` y `data-theme` en el HTML inicial para evitar destellos al cargar. Los detalles heredan la sección.
- Si cambia un color, actualizar el mapa visual y el registro en la misma tarea. Comprobar enlaces, foco, marca y escenas en los seis fondos. Mantener reglas de impresión independientes.
