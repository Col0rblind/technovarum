# Instrumento 2: Matriz de Casos de Prueba

## Datos de Diligenciamiento

| Campo | Valor Diligenciado |
| :--- | :--- |
| **Proyecto** | TechNovarum — Página de presentación |
| **URL publicada** | `https://col0rblind.github.io/technovarum/` |
| **Responsable de pruebas** | Isaac David (`Col0rblind`) |
| **Fecha de ejecución** | 2026-12-08 |
| **Entorno de pruebas** | Windows + Node.js v26.13.1 (servidor HTTP local y `scripts/quality-audit.mjs`) |

## Instrucciones y Parámetros de Diligenciamiento

1. Ejecute cada caso siguiendo los **Pasos** indicados en un entorno limpio.
2. Compare el comportamiento observado contra el **Resultado Esperado**.
3. Registre el **Resultado Obtenido** de forma concreta (código HTTP, peso en bytes o comportamiento).
4. Asigne el estado final usando los parámetros:
   - **Aprobado:** El resultado obtenido coincide totalmente con lo esperado.
   - **Pendiente visual:** Verificado a nivel de código/estático; falta confirmación interactiva en navegador web.
   - **Fallido:** Se presenta error o desviación frente a lo esperado.

---

## Matriz Diligenciada

| ID | Módulo / Función | Precondición | Pasos de Ejecución | Resultado Esperado | Resultado Obtenido (Evidencia) | Estado |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| CP-01 | Página principal (`index.html`) | Servidor HTTP activo en la raíz del proyecto. | Realizar petición `GET /` y `GET /index.html`. | Código HTTP `200`, contenido HTML completo de TechNovarum. | `GET / -> 200 (8653 bytes)` y `GET /index.html -> 200 (8653 bytes)`. | Aprobado |
| CP-02 | Compatibilidad de enlace previo (`TechNovarum.html`) | Servidor HTTP activo en la raíz del proyecto. | Realizar petición `GET /TechNovarum.html`. | Código HTTP `200` con redirección hacia `index.html` y enlace manual. | `GET /TechNovarum.html -> 200 (608 bytes)` con `meta refresh` a `index.html`. | Aprobado |
| CP-03 | Carga de recursos estáticos (CSS, JS, WebP, SVG) | Servidor HTTP activo. | Solicitar cada recurso referenciado desde `index.html`. | Todos los recursos responden `200` con tamaño > 0 bytes. | `styles.css` (6378 B), `theme.js` (1509 B), `logo-light.webp` (25344 B), `logo-dark.webp` (26466 B), `favicon.svg` (422 B), todos `200`. | Aprobado |
| CP-04 | Seguridad de enlaces externos | Archivo `index.html` disponible. | Inspeccionar todos los `<a>` con `target="_blank"`. | Cada enlace incluye `rel="noopener noreferrer"`. | 4 enlaces externos detectados (`wa.me`); 4/4 aprobados por `quality-audit.mjs`. | Aprobado |
| CP-05 | Contraste de color WCAG 2.1 AA | Tokens definidos en `assets/css/styles.css`. | Ejecutar `node scripts/quality-audit.mjs`. | Todos los pares de texto/botones $\ge 4.5:1$ y foco $\ge 3.0:1$. | 10 pares medidos entre `5.17:1` y `18.69:1` (claro, oscuro y botón WhatsApp `5.42:1`). | Aprobado |
| CP-06 | Accesibilidad estructural HTML5 | Archivo `index.html` disponible. | Ejecutar `node scripts/quality-audit.mjs`. | `DOCTYPE`, `lang="es"`, 1 `<h1>`, `.skip-link`, `<main>`, `alt` y dimensiones en `<img>`. | Todas las verificaciones estructurales aprobadas (`0` errores). | Aprobado |
| CP-07 | Navegación por teclado y anclas internas | Página abierta en navegador web. | Presionar `Tab` para activar `.skip-link` y navegar a `#servicios`, `#marcas`, `#contacto`. | El foco salta a `#contenido` y cada sección se muestra con contorno visible. | `.skip-link` y `:focus-visible` implementados en HTML/CSS; pendiente prueba manual en navegador. | Pendiente visual |
| CP-08 | Selector de tema claro/oscuro (`#theme-toggle`) | Página abierta en navegador con JS activo y sin JS. | Hacer clic en `#theme-toggle`, recargar página; probar también con JS desactivado. | Alterna `data-theme`, persiste en `localStorage` y mantiene soporte `prefers-color-scheme`. | Lógica verificada en `assets/js/theme.js` con `try/catch`; pendiente prueba manual en navegador. | Pendiente visual |

---

## Resumen de Ejecución

- **Casos totales:** 8
- **Aprobados por ejecución automatizada / HTTP:** 6 (`CP-01` a `CP-06`)
- **Pendientes de inspección visual directa en navegador:** 2 (`CP-07` y `CP-08`)
- **Casos fallidos:** 0
