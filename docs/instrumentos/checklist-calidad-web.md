# Instrumento 1: Lista de Verificación de Calidad Web (Checklist)

## Datos de Diligenciamiento

| Campo | Valor Diligenciado |
| :--- | :--- |
| **Proyecto** | TechNovarum — Página de presentación |
| **URL publicada** | `https://col0rblind.github.io/technovarum/` |
| **Versión evaluada** | Refactorización v1.1 (rama `main`) |
| **Responsable de evaluación** | Isaac David (`Col0rblind`) |
| **Fecha de diligenciamiento** | 2026-12-08 |
| **Herramientas TIC usadas** | `node scripts/quality-audit.mjs`, servidor HTTP local, Git / GitHub Actions |

## Instrucciones y Parámetros de Diligenciamiento

1. Revise cada criterio en el código fuente o mediante la herramienta automática `node scripts/quality-audit.mjs`.
2. Marque la casilla `[x]` si el criterio se cumple o `[ ]` si falta por corregir.
3. Seleccione el estado según los parámetros establecidos:
   - **Cumple:** El criterio se verifica sin observaciones pendientes.
   - **Parcial:** Se cumple de forma incompleta o requiere ajuste menor.
   - **No cumple:** No se satisface el criterio; requiere acción correctiva.
4. Registre en **Evidencia / Observación** el archivo, dato medido o comando que respalda la calificación.

---

## Lista de Verificación Diligenciada

| ID | Categoría | Criterio a Verificar | Marcado | Estado | Evidencia / Observación Diligenciada |
| :--- | :--- | :--- | :---: | :--- | :--- |
| CHK-01 | Despliegue | Existe `index.html` en la raíz y `.nojekyll` para servir el sitio en GitHub Pages. | `[x]` | Cumple | Archivos `index.html` y `.nojekyll` creados y verificados en raíz. |
| CHK-02 | Compatibilidad | Se mantiene `TechNovarum.html` redirigiendo a `index.html` para no romper enlaces previos. | `[x]` | Cumple | `TechNovarum.html` incluye `<meta http-equiv="refresh" content="0; url=index.html">` y enlace manual. |
| CHK-03 | Estándar HTML5 | El documento declara `<!DOCTYPE html>`, `lang="es"`, `<meta charset="utf-8">` y `viewport`. | `[x]` | Cumple | Aprobado por `quality-audit.mjs` en `index.html`. |
| CHK-04 | Higiene de código | No existen metadatos residuales ni estilos `style="..."` en línea dentro del HTML. | `[x]` | Cumple | Se eliminó `claude:search` y los 5 atributos `style="..."`; auditado al 100 %. |
| CHK-05 | Modularidad | HTML, CSS, JS e imágenes están separados en carpetas organizadas. | `[x]` | Cumple | Estructura `index.html`, `assets/css/styles.css`, `assets/js/theme.js` y `assets/img/`. |
| CHK-06 | Accesibilidad (Navegación) | Jerarquía única (`h1` → `h2` → `h3`), landmarks semánticos y enlace `.skip-link`. | `[x]` | Cumple | 1 `<h1>`, 3 `<h2>`, 5 `<h3>`, `<main id="contenido">` y `.skip-link` validados. |
| CHK-07 | Accesibilidad (Contraste) | Contraste WCAG 2.1 AA $\ge 4.5:1$ en texto/botones y $\ge 3.0:1$ en foco visible (claro y oscuro). | `[x]` | Cumple | Medido con `quality-audit.mjs`: mínimo `5.17:1` en botón claro y `5.42:1` en botón WhatsApp. |
| CHK-08 | Accesibilidad (Movimiento) | Existe soporte para `@media (prefers-reduced-motion: reduce)`. | `[x]` | Cumple | Implementado al final de `assets/css/styles.css`. |
| CHK-09 | Rendimiento | Imágenes WebP separadas del HTML (cacheables) con `width` y `height` explícitos. | `[x]` | Cumple | `logo-light.webp` (25,344 B) y `logo-dark.webp` (26,466 B) externos con `width="900" height="552"`. |
| CHK-10 | Seguridad | Enlaces externos con `target="_blank"` usan `rel="noopener noreferrer"` y política `referrer`. | `[x]` | Cumple | 4 enlaces externos protegidos y `<meta name="referrer" content="strict-origin-when-cross-origin">`. |
| CHK-11 | SEO y Previsualización | Incluye `description`, `canonical`, Open Graph (`og:*`) y `favicon.svg`. | `[x]` | Cumple | Configurado en `<head>` de `index.html` con `assets/img/favicon.svg`. |
| CHK-12 | Automatización (CI) | Existe flujo de GitHub Actions que ejecuta la auditoría ante cambios en `main`. | `[x]` | Cumple | Configurado en `.github/workflows/quality-check.yml`. |

---

## Resumen de Resultados

- **Total de criterios evaluados:** 12
- **Criterios en estado "Cumple":** 12 (100 %)
- **Criterios en estado "Parcial" / "No cumple":** 0
- **Dictamen:** **Aprobado** — El sitio cumple con los estándares de calidad web definidos para su publicación en GitHub Pages.
