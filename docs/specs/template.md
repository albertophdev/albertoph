# Nombre de la capacidad

**ID estable** · **Estado de especificación** (borrador, acordada, sustituida) · **Estado de entrega** (pendiente, en curso, verificada)

## Objetivo y límites

Quién usa la página, qué necesita conseguir, qué queda fuera y qué decisiones faltan. Enlazar la guía y señalar excepciones justificadas.

## Contrato

- Tipo de página, ID, padre, rutas ES/EN, navegación y metadatos.
- Fuentes, claves, tipos, campos obligatorios, valores vacíos, borradores y traducción ausente.
- Composición por ancho, tema, tipografía, escena, controles, interacción con teclado y movimiento reducido.
- Resultado sin JavaScript y ante errores. Privacidad y publicación.

## Escenarios de aceptación

| ID | Dado | Cuando | Entonces | Prueba |
| --- | --- | --- | --- | --- |
| FEATURE-01 | Datos válidos en ambos idiomas | Cambio de idioma | Se abre la misma entidad traducida | Navegador |
| FEATURE-02 | Falta una clave obligatoria | Compilo | El error identifica archivo y clave | Compilación negativa |

## Plan y tareas

Enumerar dependencias y archivos. Dividir en tareas enlazadas a IDs de aceptación. Indicar orden, riesgos y cómo retirar el cambio.

## Evidencia

| ID propio o heredado | Estado | Comando o recorrido, entorno y resultado |
| --- | --- | --- |
| FEATURE-01 | Pendiente | Por ejecutar |

Registrar limitaciones y decisiones que hayan cambiado. Vincular desde el catálogo.

## Cobertura heredada

Usar la [matriz completa](acceptance.md) para interpretar cada fila. Registrar la evidencia concreta, incluidas correcciones y reintentos. Mantener como pendiente lo probado parcialmente. Justificar exclusiones según el encargo. Los ID numéricos identifican verificaciones y los demás enlazan con el catálogo.

| Fila | Contrato | Prueba prevista | Estado | Evidencia |
| --- | --- | --- | --- | --- |
| 01 | WEB-01 | Compilar y abrir las rutas exactas | Pendiente | |
| 02 | WEB-01 | Comparar HTML, metadatos y carga sin JS | Pendiente | |
| 03 | WEB-02 | Revisar ID común y fuentes localizadas | Pendiente | |
| 04 | UI-01 | Inspeccionar colores iniciales y registro | Pendiente | |
| 05 | UI-01 | Medir tipografía a 375 y 1440 px | Pendiente | |
| 06 | MOT-01 | Comprobar avance real del SVG y duración | Pendiente | |
| 07 | MOT-01 | Comparar fotogramas, posición y tiempos | Pendiente | |
| 08 | UI-02 | Revisar SVG, ubicación activa y foco | Pendiente | |
| 09 | MOT-01 | Verificar seis efectos con foco y puntero | Pendiente | |
| 10 | NAV-01 | Probar teclado, cierre, cambio de ancho y sin JS | Pendiente | |
| 11 | MOT-02 | Reducir al inicio, en caliente y reanudar | Pendiente | |
| 12 | WEB-03 | Provocar clave ausente y colisión de URL | Pendiente | |
| 13 | SYS-01 | Revisar reutilización, tokens y geometría | Pendiente | |
| Integración | MOT-03 | Probar salto entre destinos visibles e historial | Pendiente | |
