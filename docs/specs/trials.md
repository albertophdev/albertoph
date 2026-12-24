# Revisión independiente de dos ensayos

Se entregó a cada agente una copia de las guías y los recursos de diseño. Se solicitó una página secundaria bilingüe en Astro. Estas pruebas preceden a la última revisión de AGENTS.md. Las correcciones documentales todavía no se han evaluado con otra pareja de agentes.

## Alcance y entorno

El archivo del Blog vacío y el detalle ficticio de un visor orbital se construyeron fuera del repositorio. Se probaron prefijos simétricos solo para el ensayo. Se excluyeron las seis raíces de navegación, la transición entre páginas, el dominio y RSS. Se inspeccionaron los destinos de retorno sin navegar a raíces inexistentes.

Node 24.24.0 oficial en macOS ARM, Astro 7.5.3 y Chrome 158. La firma de la aplicación que incluía el primer ejecutable Node impedía cargar Rolldown. Ambas compilaciones posteriores generaron dos páginas cada una. Las versiones describen el ensayo y no fijan dependencias de producción.

Se cargaron cuatro rutas en 320, 375, 700, 760, 960, 961, 1024, 1200 y 1440 px, más una carga por ruta sin JavaScript a 375 px. En las 40 cargas no se observó desbordamiento horizontal ni errores de recursos solicitados. A 375 y 1440 px se probó la preferencia de movimiento al cargar y al cambiarla. Se revisaron las capturas españolas de ambos anchos y el código de las dos implementaciones.

## Resultados

| Criterio | Archivo del Blog · GPT-6.2 Sol | Ficha de proyecto · GPT-6 Luna |
| --- | --- | --- |
| WEB-01 | HTML localizado, estado vacío y retorno correctos | HTML localizado, caso y retorno correctos |
| WEB-02 | YAML y página compartida. Firma y pie con literales | Fallo. Textos y destinos incrustados en dos archivos Astro |
| WEB-03 | Rechazó la falta de empty y la ruta duplicada /es/blog/. El segundo mensaje omitió los dos orígenes | Fallo. Sin validación de registros |
| UI-01 | Parcial. Paleta Glaciar, título de 55 px en escritorio y recursos cargados. Rangos declarados de fuentes incorrectos | Fallo. Paleta Aurora reconocible, faltan firma, iconos y pesos correctos. Radio de 8 px |
| UI-02 | Foco y enlace visibles en código. Revisión de colores forzados pendiente | Desplegable funcional con Enter. Foco de 2 px y contorno del detalle ajenos a la guía |
| NAV-01 | Abrió seis enlaces en móvil, Escape cerró y devolvió el foco. Enlaces disponibles sin JS. Queda probar el resto de cierres | Fallo. Seis enlaces visibles en móvil sin desplegable |
| MOT-01 | Parcial. Firma animada y cuatro meteoros con los periodos esperados. Faltan efectos de Lucide y entradas | Fallo. Sin escena ni animación de firma |
| MOT-02 | Firma detenida, cero animaciones CSS activas y fotogramas estables en las dos pruebas | No evaluable. La ausencia de movimiento inicial invalida la comparación |
| MOT-03 | Fuera de alcance | Fuera de alcance |
| SYS-01 | Parcial. Plantillas, YAML y registro, pero el layout base fija Blog y hay colores repetidos | Fallo. Layout compartido sin registro, diccionario ni componentes de navegación reutilizables |

Ninguna de las dos páginas supera todos los criterios. El contenido ficticio del visor no acredita experiencia profesional. No incorporar estas páginas ni sus textos al sitio.

## Cambios derivados

Se añadieron la matriz obligatoria de cobertura, las excepciones tipográficas de la V2, el requisito de probar movimiento antes de reducirlo y la prohibición de rebajar criterios desde una ficha local. La siguiente prueba de integración debería partir de componentes compartidos reales y verificar que una tercera página hereda la cabecera, la marca y la escena sin reimplementarlas.
