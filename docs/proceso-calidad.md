<!-- PORTADA -->

<div align="center">

# DOCUMENTO TÉCNICO DE CALIDAD DE SOFTWARE

## Aplicación de Buenas Prácticas, Proceso Personal de Desarrollo (PSP) e Instrumentos de Calidad sobre la Página de Presentación de TechNovarum

<br>

**Proyecto:** TechNovarum — Página Web de Presentación  
**Sitio publicado en GitHub Pages:** `https://col0rblind.github.io/technovarum/`  
**Repositorio:** `https://github.com/Col0rblind/technovarum`

<br>

**Elaborado por:** Isaac David (`Col0rblind`)  
**Lugar:** Durango, México  
**Fecha:** 08 de diciembre de 2026  
**Versión del documento:** 1.1

</div>

---

## Tabla de Contenido

1. [Introducción](#1-introducción)
2. [Análisis del Componente Formativo](#2-análisis-del-componente-formativo)
3. [Selección de Buenas Prácticas según Marcos de Trabajo](#3-selección-de-buenas-prácticas-según-marcos-de-trabajo)
4. [Aplicación del Proceso Personal de Desarrollo de Software (PSP)](#4-aplicación-del-proceso-personal-de-desarrollo-de-software-psp)
5. [Diseño y Diligenciamiento de los Instrumentos de Calidad](#5-diseño-y-diligenciamiento-de-los-instrumentos-de-calidad)
6. [Conclusiones](#6-conclusiones)
7. [Referencias](#7-referencias)

---

## 1. Introducción

El presente documento recoge el análisis, diseño, aplicación y verificación de buenas prácticas de calidad de software sobre la página web de presentación de **TechNovarum**, actualmente alojada y publicada en GitHub Pages. Aunque el producto inicial correspondía a una página estática de presentación en un único archivo HTML, aplicar criterios de ingeniería de software y documentar el proceso de manera clara permite transformar un entregable básico en un proyecto mantenible, accesible, seguro y verificable.

Asimismo, siguiendo las normas básicas de presentación de un documento técnico escrito y los principios de accesibilidad de la información, se estructuran instrumentos de calidad sencillos, amigables y fáciles de diligenciar, junto con su diligenciamiento completo a partir de mediciones reales obtenidas mediante herramientas TIC. Con ello se garantiza que cualquier desarrollador o evaluador pueda comprender el sistema y validar su calidad con una curva de aprendizaje mínima.

---

## 2. Análisis del Componente Formativo

Las buenas prácticas de calidad son una compilación sistemática de métodos, estándares y técnicas que permiten optimizar las actividades del ciclo de vida del desarrollo de software. A partir de la lectura y análisis del componente formativo, se identifican tres ejes fundamentales aplicables al proyecto:

1. **Optimización del desarrollo mediante disciplina y estándar:** Codificar sin lineamientos previos genera archivos monolíticos difíciles de depurar y con fallos ocultos (como contraste deficiente, rutas de entrada incompletas o estilos incrustados). Aplicar controles desde el diseño evita retrabajo y costos de corrección posteriores.
2. **Importancia de la documentación técnica:** Una documentación clara, estructurada y cercana al código hace que la información sea de fácil acceso y reduce significativamente la curva de aprendizaje para nuevos colaboradores o futuros mantenimientos.
3. **Evaluación objetiva con instrumentos simples:** Los instrumentos de calidad (listas de verificación, matrices de prueba y rúbricas) deben contar con campos claros, instrucciones breves y parámetros definidos para facilitar su diligenciamiento constante y evitar interpretaciones ambiguas.

---

## 3. Selección de Buenas Prácticas según Marcos de Trabajo

De acuerdo con la naturaleza web estática del proyecto y los referentes de la industria, se seleccionaron las siguientes buenas prácticas organizadas por marco de trabajo:

| Marco / Estándar de Referencia | Propósito en el Proyecto | Buenas Prácticas Seleccionadas |
| :--- | :--- | :--- |
| **ISO/IEC 25010** | Evaluar de forma integral la calidad del producto software. | Medición de las 8 características del modelo: adecuación funcional, eficiencia de desempeño, compatibilidad, usabilidad, fiabilidad, seguridad, mantenibilidad y portabilidad. |
| **PSP (Personal Software Process)** | Guiar el trabajo individual del desarrollador con disciplina y métricas. | Ejecución de fases de planeación, diseño, revisión de línea base (registro de defectos), codificación/refactorización, pruebas y postmortem cuantitativo. |
| **W3C HTML5 / CSS3** | Garantizar código válido, semántico e interoperable. | Uso de `<!DOCTYPE html>`, idioma `lang="es"`, etiquetas semánticas (`header`, `nav`, `main`, `section`, `article`, `footer`), tokens CSS y separación de archivos. |
| **WCAG 2.1 (Nivel AA)** | Asegurar accesibilidad universal para todos los usuarios. | Contraste $\ge 4.5:1$ en texto y botones, $\ge 3.0:1$ en indicadores de foco, enlace de salto `.skip-link`, jerarquía única de encabezados y soporte `prefers-reduced-motion`. |
| **OWASP (Guía para sitios estáticos)** | Prevenir riesgos básicos en navegación y presentación. | Protección `rel="noopener noreferrer"` en enlaces externos, política `strict-origin-when-cross-origin`, eliminación de `style="..."` en línea y limpieza de metadatos residuales. |
| **GitHub Pages + Integración Continua** | Asegurar despliegue confiable y verificación repetible. | Archivo `index.html` en raíz, `.nojekyll`, preservación de ruta previa `TechNovarum.html` y flujo automático en GitHub Actions. |

---

## 4. Aplicación del Proceso Personal de Desarrollo de Software (PSP)

### 4.1 Flujo del Proceso Aplicado

```mermaid
flowchart LR
    A["1. Planeación PSP"] --> B["2. Revisión de Línea Base"]
    B --> C["3. Diseño Modular y WCAG"]
    C --> D["4. Refactorización HTML/CSS/JS"]
    D --> E["5. Auditoría TIC (quality-audit.mjs)"]
    E -->|Fallo| D
    E -->|Aprobado| F["6. Diligenciamiento y Documentación"]
    F --> G["7. Despliegue GitHub Pages + CI"]
```

### 4.2 Planeación y Diseño

- **Objetivo PSP:** Mejorar la calidad técnica y documental de `TechNovarum.html` (commit inicial `62081fd`) conservando íntegro el contenido comercial e identidad visual de TechNovarum.
- **Diseño modular:** Separación de responsabilidades en `index.html` (estructura), `assets/css/styles.css` (presentación y temas claro/oscuro), `assets/js/theme.js` (mejora progresiva), `assets/img/` (recursos WebP/SVG), `docs/` (documentación e instrumentos) y `scripts/quality-audit.mjs` (auditoría automatizada).

### 4.3 Revisión de Línea Base (Registro de Defectos PSP)

| ID Defecto | Fase de Origen | Categoría | Descripción del Defecto Encontrado en `62081fd` | Corrección Implementada |
| :--- | :--- | :--- | :--- | :--- |
| DEF-01 | Codificación | Despliegue | Ausencia de `index.html` en raíz; GitHub Pages devolvía `404` en `/` y solo servía `/TechNovarum.html`. | Creación de `index.html`, `.nojekyll` y redirección compatible en `TechNovarum.html`. |
| DEF-02 | Diseño | Mantenibilidad / Rendimiento | Archivo monolítico de `79,854` bytes con CSS inline y dos imágenes WebP en Base64 (`33,792` y `35,288` caracteres). | Extracción a `assets/img/logo-light.webp`, `logo-dark.webp`, `styles.css` y `theme.js`. |
| DEF-03 | Diseño | Accesibilidad (WCAG) | Contraste insuficiente en `.btn.main` claro (`2.53:1`) y `.fab` oscuro (`1.98:1`). | Ajuste de tokens `--btn-a1`/`--btn-a2` ($\ge 5.17:1$), `--focus` (`5.17:1`) y `--wa` (`5.42:1`). |
| DEF-04 | Codificación | Higiene / Seguridad | Presencia de `<meta name="claude:search">`, 5 atributos `style="..."` en línea y `rel="noopener"` sin `noreferrer`. | Eliminación de metadato residual y estilos inline; `rel="noopener noreferrer"` y `referrer`. |
| DEF-05 | Diseño | Usabilidad | Sin enlace `.skip-link`, sin barra de navegación y selector CSS `data-theme` sin control interactivo. | Adición de `.skip-link`, navegación rápida y botón `#theme-toggle` accesible. |
| DEF-06 | Documentación | Mantenibilidad | Ausencia de `README.md`, guía técnica, instrumentos de calidad y pruebas automatizadas. | Creación de documentación completa, 3 instrumentos diligenciados y flujo CI en GitHub Actions. |

### 4.4 Pruebas y Postmortem (Métricas Antes vs. Después)

| Métrica Evaluada | Línea Base (`62081fd`) | Versión Refactorizada v1.1 | Mejora Observada |
| :--- | :--- | :--- | :--- |
| Peso del HTML principal | `79,854` bytes (`TechNovarum.html`) | `8,653` bytes (`index.html`) | Reducción del **89.2 %** |
| Recursos multimedia cacheables | `0` (todo Base64 inline) | `3` (`logo-light.webp`, `logo-dark.webp`, `favicon.svg`) | Caché HTTP habilitada |
| Estilos inline (`style="..."`) | `5` ocurrencias | `0` ocurrencias | Eliminación del **100 %** |
| Contraste mínimo botón primario (claro) | `2.53:1` (Falla WCAG AA) | `5.17:1` (Aprueba WCAG AA) | **+104 %** en ratio de contraste |
| Contraste botón WhatsApp (oscuro) | `1.98:1` (Falla WCAG AA) | `5.42:1` (Aprueba WCAG AA) | Cumplimiento completo en ambos temas |
| Puntaje Rúbrica ISO/IEC 25010 | `7 / 16` (`43.8 %`) | `16 / 16` (`100 %`) | **+9 puntos** de madurez |

---

## 5. Diseño y Diligenciamiento de los Instrumentos de Calidad

### 5.1 Criterios de Diseño Amigable

Para asegurar un diligenciamiento rápido y sin fricciones, los tres instrumentos fueron diseñados bajo una estructura uniforme:

- **Encabezado de identificación:** Datos básicos del proyecto, responsable, fecha y herramientas TIC utilizadas.
- **Instrucciones y parámetros explícitos:** Escalas simples (`Cumple / Parcial / No cumple`, `Aprobado / Pendiente visual / Fallido` y escala `0–2`) que eliminan la subjetividad.
- **Evidencia concreta por fila:** Espacio específico para registrar el resultado medido y las observaciones de cierre.

### 5.2 Resumen de los Instrumentos Diligenciados

| Instrumento | Propósito | Parámetros Utilizados | Resultado Diligenciado | Archivo |
| :--- | :--- | :--- | :--- | :--- |
| **1. Lista de Verificación de Calidad Web** | Validar cumplimiento técnico de estándares HTML5, CSS3, WCAG, SEO y seguridad. | Casilla `[x]`/`[ ]`, estado (`Cumple`, `Parcial`, `No cumple`) y evidencia. | **12 / 12** criterios en estado **Cumple (100 %)**. | [checklist-calidad-web.md](instrumentos/checklist-calidad-web.md) |
| **2. Matriz de Casos de Prueba** | Verificar funcionamiento de rutas HTTP, recursos, enlaces y accesibilidad. | Estado (`Aprobado`, `Pendiente visual`, `Fallido`) y resultado obtenido. | **6 Aprobados** (HTTP `200` y auditoría automática), **2 Pendiente visual** (interacción manual en navegador), **0 Fallidos**. | [matriz-casos-prueba.md](instrumentos/matriz-casos-prueba.md) |
| **3. Rúbrica ISO/IEC 25010** | Comparar la calidad global del producto antes y después de las mejoras. | Escala `0` (No cumple), `1` (Parcial), `2` (Cumple). | Subió de **7 / 16** (Línea Base) a **16 / 16** (Versión v1.1). | [rubrica-iso-25010.md](instrumentos/rubrica-iso-25010.md) |

### 5.3 Herramienta TIC de Verificación Automatizada

Además de los formatos en Markdown y diagramas Mermaid, se desarrolló el script [`scripts/quality-audit.mjs`](../scripts/quality-audit.mjs) en **Node.js**, integrado en GitHub Actions ([`quality-check.yml`](../.github/workflows/quality-check.yml)), el cual obtuvo **54 verificaciones aprobadas y 0 fallidas** en su última ejecución.

---

## 6. Conclusiones

1. **Impacto real en proyectos sencillos:** Incluso en una página web de presentación estática, aplicar buenas prácticas de ingeniería de software genera mejoras tangibles: se redujo el peso del HTML inicial en un 89.2 %, se habilitó la caché de imágenes y estilos, se corrigió el fallo 404 en la ruta raíz de GitHub Pages y se aseguró el cumplimiento de contraste WCAG 2.1 AA en ambos temas.
2. **Valor de la disciplina PSP y los marcos de trabajo:** Combinar el proceso personal PSP con referentes como ISO/IEC 25010, W3C, WCAG 2.1 y OWASP permitió detectar 6 defectos concretos de diseño, codificación, accesibilidad y despliegue que pasaban desapercibidos a simple vista.
3. **Documentación e instrumentos centrados en el usuario:** Diseñar listas de verificación, matrices de prueba y rúbricas con lenguaje sencillo, escalas claras y ejemplos diligenciados facilita el control de calidad continuo y reduce la curva de aprendizaje para cualquier persona que deba mantener el sitio en el futuro.
4. **Sostenibilidad mediante automatización TIC:** La incorporación del script `quality-audit.mjs` y su ejecución automática en GitHub Actions garantiza que futuras modificaciones sobre el repositorio mantengan el mismo estándar de calidad antes de llegar a producción.

---

## 7. Referencias

- International Organization for Standardization. *ISO/IEC 25010: Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE)*.
- World Wide Web Consortium (W3C). *Web Content Accessibility Guidelines (WCAG) 2.1*.
- Humphrey, W. S. *Introduction to the Personal Software Process (PSP)*. Addison-Wesley.
- Guía técnica complementaria del repositorio: [Arquitectura y Mantenimiento](arquitectura-y-mantenimiento.md).
