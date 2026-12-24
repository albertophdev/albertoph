---
title: Orbit Agents
summary: Desarrollo Orbit, una aplicación nativa de escritorio en Rust para crear y coordinar agentes de IA, conectar herramientas y avanzar en tareas de varios pasos desde un chat.
publishedAt: '2026-12-24'
slug: orbit-agents
link: /
action: Volver a la portada
---

Orbit Agents nace de una necesidad cotidiana: trabajar con distintos agentes de IA sin perder el contexto entre tareas. Es una aplicación nativa de escritorio hecha en Rust, con una interfaz de chat y pantallas para configurar agentes, herramientas, flujos y automatizaciones.

Orbit ya participa en su propio desarrollo. Su arquitectura separa la interfaz del núcleo de la aplicación, que reúne el dominio, las reglas, los casos de uso y las conexiones con proveedores y herramientas.

## Agentes configurables

Cada agente puede tener sus propias instrucciones, modelo, conexión y permisos. Así puedo preparar perfiles especializados para tareas concretas, como analizar requisitos, desarrollar una funcionalidad o revisar cambios.

El chat general también permite hablar con Orbit de forma natural para configurar agentes y flujos. Las propuestas que afectan al catálogo quedan pendientes de revisión antes de aplicarse.

## Modelos y conexiones

Orbit puede conectarse a cuentas de ChatGPT, modelos de OpenRouter y servicios locales de Ollama. Cada agente conserva su propia selección de conexión y modelo, mientras que el chat general tiene su selector independiente.

La aplicación organiza el contexto para conversaciones largas. Permite elegir un presupuesto de tokens, resume mensajes anteriores cuando hace falta y conserva el trabajo con archivos en la memoria de la conversación.

## Herramientas y acceso a archivos

Los agentes pueden recibir permisos para leer y escribir archivos, hacer preguntas y usar otras herramientas. Orbit incluye lectura de archivos, búsqueda por nombre y contenido, exploración de carpetas, escritura y aplicación de parches.

El acceso se define por chat, agente o flujo. Se puede conceder acceso de lectura o escritura a carpetas concretas y añadir exclusiones. Orbit valida las rutas antes de operar, registra la actividad y muestra los resultados en el chat y en la sección de ejecuciones.

También se pueden conectar servidores MCP para dar acceso a herramientas externas. Orbit permite configurarlos, probarlos y aprobarlos, y cada agente solo tiene acceso a los servidores que se le hayan autorizado.

## Flujos y tareas de varios pasos

Un flujo puede encadenar varios agentes. Por ejemplo, uno extrae los requisitos, otro implementa la funcionalidad y un tercero revisa el resultado. Cada paso recibe el mensaje inicial y puede continuar a partir del resultado del paso anterior.

En tareas largas, Orbit puede mantener un plan visible con dependencias y estados. Los pasos se conservan en el historial y se pueden reanudar desde el chat cuando queda trabajo pendiente.

Las ejecuciones tienen su propia sección para consultar cada paso y su actividad. Orbit muestra las operaciones de herramientas en orden y permite detener un flujo después del paso actual, conservando la respuesta que ya estaba en curso.

## Búsqueda web y otras capacidades

Orbit puede buscar en la web y leer páginas, además de trabajar con archivos del equipo y servidores MCP. Las herramientas disponibles dependen del proveedor y de los permisos configurados para el agente.

La aplicación también incluye automatizaciones con horarios y mensajes guardados. Por ahora, se pueden ejecutar manualmente. La activación automática por horario todavía está pendiente.

## Construcción progresiva

Orbit Agents es un proyecto personal en evolución. La idea es crear un entorno flexible en el que pueda combinar modelos, agentes y herramientas para resolver tareas de desarrollo y otros trabajos repetibles.

La interfaz actual es de escritorio y está escrita en Rust con Iced. El núcleo se mantiene separado para poder reutilizarlo más adelante desde otros puntos de entrada, como una terminal o un servidor.
