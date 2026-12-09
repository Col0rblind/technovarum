<!-- PORTADA -->

<div align="center">

# EVALUACIÓN Y AJUSTE DEL PROCESO DE DESARROLLO DE SOFTWARE

## Análisis de Comportamiento, Reordenamiento de Secuencia de Ejecución y Mejoras Operativas y Técnicas para TechNovarum

<br>

**Proyecto:** TechNovarum — Página Web de Presentación  
**Sitio publicado en GitHub Pages:** `https://col0rblind.github.io/technovarum/`  
**Repositorio:** `https://github.com/Col0rblind/technovarum`

<br>

**Elaborado por:** Isaac David (`Col0rblind`)  
**Lugar:** Durango, México  
**Fecha:** 08 de diciembre de 2026  
**Versión del documento:** 1.0

</div>

---

## Tabla de Contenido

1. [Introducción](#1-introducción)
2. [Análisis del Componente Formativo](#2-análisis-del-componente-formativo)
3. [Reconocimiento de la Metodología Seleccionada](#3-reconocimiento-de-la-metodología-seleccionada)
4. [Evaluación del Comportamiento Llevado a Cabo y Propuesta de Nueva Secuencia](#4-evaluación-del-comportamiento-llevado-a-cabo-y-propuesta-de-nueva-secuencia)
5. [Cambios Aplicados a Nivel Operativo y Técnico](#5-cambios-aplicados-a-nivel-operativo-y-técnico)
6. [Buenas Prácticas Seleccionadas según Marcos de Trabajo](#6-buenas-prácticas-seleccionadas-según-marcos-de-trabajo)
7. [Conclusiones](#7-conclusiones)

---

## 1. Introducción

La calidad de un producto software no depende únicamente de refactorizar el código una vez, sino de evaluar cómo se ejecutó el proceso de desarrollo, detectar fallos en la secuencia de trabajo y ajustar tanto las prácticas operativas como los controles técnicos. Durante la evolución de la página web de **TechNovarum** en GitHub Pages se presentaron incidencias reales entre commits (`62081fd` y `955e5cb`), tales como errores `404` en la ruta raíz y fallos en el flujo de integración continua por archivos excluidos en `.gitignore`.

Este documento evalúa ese comportamiento a la luz de la metodología seleccionada, propone un reordenamiento en la secuencia de ejecución de procesos y documenta los ajustes operativos y técnicos efectivamente implementados en el repositorio.

---

## 2. Análisis del Componente Formativo

El componente formativo establece que mejorar la calidad requiere observar el proceso completo de construcción y entrega del software bajo un enfoque de mejora continua:

- **Retroalimentación basada en hechos:** Los incidentes ocurridos durante las pruebas o el despliegue (como un fallo en GitHub Actions o una ruta 404) son insumos directos para corregir la forma de trabajar, no solo el síntoma puntual.
- **Diferenciación entre ajustes operativos y técnicos:** Un problema de proceso rara vez se resuelve únicamente editando una línea de HTML; requiere tanto **reglas operativas** (qué pasos ejecuta el desarrollador y en qué orden antes de publicar) como **controles técnicos** (herramientas automatizadas que impidan repetir el error).
- **Prevención temprana (*Shift-Left*):** Validar antes de confirmar un cambio (`pre-commit`) cuesta segundos y evita fallos en la nube y retrabajos en commits posteriores.

---

## 3. Reconocimiento de la Metodología Seleccionada

Para el proyecto **TechNovarum** se reconoce una estrategia metodológica híbrida acorde a su escala individual y entrega continua en GitHub Pages:

1. **PSP (Personal Software Process):** Metodología base para el trabajo individual disciplinado. Estructura cada iteración en Planeación, Diseño, Revisión, Codificación, Pruebas y Postmortem, midiendo defectos y resultados concretos.
2. **Flujo Iterativo e Incremental sobre GitHub Flow + CI/CD:** Permite publicar mejoras cortas sobre la rama `main` respaldadas por un flujo automatizado de verificación en GitHub Actions (`.github/workflows/quality-check.yml`) antes de considerar estable una entrega en GitHub Pages.

Esta combinación conserva la agilidad necesaria para un sitio estático sin sacrificar trazabilidad, control de versiones ni rigor de calidad.

---

## 4. Evaluación del Comportamiento Llevado a Cabo y Propuesta de Nueva Secuencia

### 4.1 Diagnóstico del Comportamiento Observado

Al analizar las dos primeras iteraciones del repositorio se identificaron dos desviaciones clave en el flujo de trabajo:

| Iteración / Commit | Comportamiento Observado | Impacto Real | Causa Raíz en el Proceso |
| :--- | :--- | :--- | :--- |
| Iteración 1 (`62081fd`) | Se creó y subió únicamente `TechNovarum.html` sin `index.html`, sin documentación ni pruebas previas. | Error `404` al acceder a `https://col0rblind.github.io/technovarum/` y defectos WCAG ocultos. | Se ejecutó el despliegue antes de validar estructura mínima de GitHub Pages y accesibilidad. |
| Iteración 2 (`955e5cb`) | Se probó la URL publicada antes de ejecutar `push`, y luego al hacer `git add .` existía una regla `*docs` en `.gitignore`. | GitHub Actions falló con **5 errores `[FAIL]`** por ausencia de la carpeta `docs/` en el repositorio remoto. | No existía verificación local previa al commit (`pre-commit`) ni validación técnica sobre `.gitignore` y `git status -u`. |

### 4.2 Cambio Propuesto en la Secuencia de Ejecución

Se reemplaza la secuencia reactiva anterior por un flujo preventivo con compuertas de calidad (*Quality Gates*) antes del `commit` y del `push`:

```mermaid
flowchart LR
    subgraph Antes["Secuencia Anterior (Reactiva)"]
        A1["Editar archivos"] --> A2["git add . / commit / push"] --> A3["Fallo en GitHub Pages o CI"] --> A4["Corregir después"]
    end

    subgraph Nueva["Nueva Secuencia Propuesta (Preventiva)"]
        N1["1. Planeación PSP"] --> N2["2. Edición Modular"] --> N3["3. Auditoría Local (npm run audit + guardia .gitignore)"]
        N3 -->|Fallo| N2
        N3 -->|Aprobado| N4["4. Revisión git status -u y Pre-Commit Hook"]
        N4 --> N5["5. Commit y Push a main"]
        N5 --> N6["6. CI GitHub Actions + Verificación HTTP en Pages"]
    end
```

---

## 5. Cambios Aplicados a Nivel Operativo y Técnico

### 5.1 Cambios de Nivel Operativo

1. **Estandarización de comandos en [`package.json`](../package.json):** Se definieron los comandos únicos `npm run audit` y `npm run hooks:install` para evitar variaciones manuales al ejecutar controles.
2. **Compuerta operativa previa al commit ([`.githooks/pre-commit`](../.githooks/pre-commit)):** Se incorporó un hook de Git que ejecuta automáticamente `node scripts/quality-audit.mjs` antes de permitir cualquier `commit`, evitando subir cambios rotos o incompletos.
3. **Procedimiento Operativo Estándar documentado:** Se actualizó la sección 4 de [`docs/arquitectura-y-mantenimiento.md`](arquitectura-y-mantenimiento.md) y [`README.md`](../README.md) estableciendo la secuencia obligatoria: activar hooks → `npm run audit` → `git status -u` → `commit/push` → verificar GitHub Pages.

### 5.2 Cambios de Nivel Técnico

1. **Guardia automática contra exclusiones en `.gitignore` ([`scripts/quality-audit.mjs`](../scripts/quality-audit.mjs)):** El script ahora ejecuta `git check-ignore` sobre todos los archivos requeridos del proyecto (incluyendo `docs/`), fallando inmediatamente si una regla de `.gitignore` vuelve a bloquear documentación o recursos críticos.
2. **Validación técnica de anclas internas (`#id`):** El auditor extrae cada enlace `href="#..."` de `index.html` y verifica que el `id` destino exista realmente en el DOM, previniendo enlaces de navegación rotos.
3. **Verificación técnica de compatibilidad en `TechNovarum.html`:** El auditor comprueba que la redirección `meta refresh` hacia `index.html` y el idioma `lang="es"` permanezcan íntegros.
4. **Integración de `npm run audit` en CI ([`.github/workflows/quality-check.yml`](../.github/workflows/quality-check.yml)):** Unifica la ejecución local y la nube bajo el mismo comando y valida también la presencia estructural de este informe de evaluación.

---

## 6. Buenas Prácticas Seleccionadas según Marcos de Trabajo

| Marco de Trabajo | Buena Práctica Seleccionada | Aplicación Directa en el Ajuste del Proceso |
| :--- | :--- | :--- |
| **PSP (Postmortem y Mejora)** | Análisis causa raíz de defectos de proceso y ajuste de listas de verificación personales. | Registro de las incidencias de `62081fd` y `955e5cb` y actualización de la secuencia de trabajo. |
| **DevOps / Integración Continua (*Shift-Left*)** | Desplazar validaciones automáticas hacia la etapa previa al `commit`. | Implementación de `.githooks/pre-commit` y guardia `git check-ignore` en local antes de llegar a CI. |
| **ISO/IEC 25010 (Fiabilidad y Mantenibilidad)** | Reducir errores humanos mediante verificaciones repetibles y reproducibles. | Comandos unificados en `package.json` y verificación automática de archivos, estructura y rutas. |
| **W3C / WCAG 2.1 AA** | Garantizar navegabilidad funcional mediante anclas válidas y salto de contenido. | Validación automática de todos los destinos `#id` y contraste de color en `scripts/quality-audit.mjs`. |

---

## 7. Conclusiones

1. **Corrección en la raíz del proceso:** Evaluar el comportamiento real permitió descubrir que el problema no estaba solo en el código HTML, sino en la secuencia de ejecución sin compuertas locales previas al `commit` y al `push`.
2. **Sinergia entre lo operativo y lo técnico:** La combinación del procedimiento operativo estándar (`npm run hooks:install`, `git status -u`) con la guardia técnica de `git check-ignore` y validación de anclas en `quality-audit.mjs` elimina la recurrencia del error detectado en GitHub Actions.
3. **Proceso maduro y sostenible:** Con la nueva secuencia preventiva alineada a PSP, GitHub Flow, ISO/IEC 25010 y *Shift-Left Testing*, cada cambio futuro pasa por el mismo estándar verificable tanto en el entorno local del desarrollador como en la nube.
