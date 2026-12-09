# Lista de Verificación de Calidad Web (Checklist)

- **Proyecto:** TechNovarum — Página de presentación publicada en GitHub Pages
- **Marcos de referencia:** W3C HTML5/CSS3, WCAG 2.1 Nivel AA, OWASP (sitios estáticos), ISO/IEC 25010
- **Herramienta de verificación automatizada:** [`scripts/quality-audit.mjs`](../../scripts/quality-audit.mjs)

| ID | Categoría | Criterio de Calidad | Verificación | Estado |
| :--- | :--- | :--- | :--- | :--- |
| CHK-01 | Estructura y Despliegue | Existe `index.html` como punto de entrada estándar en GitHub Pages y `.nojekyll` para evitar procesamiento innecesario. | Inspección de archivos / Script | Cumple |
| CHK-02 | Compatibilidad | Se conserva `TechNovarum.html` con redirección hacia `index.html` para no romper enlaces previos compartidos. | Inspección de `TechNovarum.html` | Cumple |
| CHK-03 | Estándar HTML5 | Declaración `<!DOCTYPE html>`, idioma `lang="es"`, `<meta charset="utf-8">` y `viewport` responsivo. | Script `quality-audit.mjs` | Cumple |
| CHK-04 | Higiene de Código | Sin metadatos residuales ni estilos CSS inline (`style="..."`) en el marcado HTML. | Script `quality-audit.mjs` | Cumple |
| CHK-05 | Modularidad | Separación de responsabilidades: HTML (`index.html`), CSS (`assets/css/styles.css`), JS (`assets/js/theme.js`) e imágenes WebP externas. | Inspección de estructura | Cumple |
| CHK-06 | Accesibilidad (WCAG 2.1) | Jerarquía de encabezados única (`h1` → `h2` → `h3`), landmarks (`header`, `nav`, `main`, `section`, `footer`) y enlace `skip-link`. | Script `quality-audit.mjs` | Cumple |
| CHK-07 | Accesibilidad Visual | Contraste de color $\ge 4.5:1$ en texto y botones principales, $\ge 3:1$ en indicadores de foco en modo claro y oscuro. | Script `quality-audit.mjs` | Cumple |
| CHK-08 | Accesibilidad de Movimiento | Regla `@media (prefers-reduced-motion: reduce)` activa para desactivar desplazamiento suave y transiciones. | Revisión de `styles.css` | Cumple |
| CHK-09 | Rendimiento | Imágenes WebP extraídas fuera del HTML (habilita caché HTTP) con atributos explícitos `width` y `height` (evita CLS). | Script `quality-audit.mjs` | Cumple |
| CHK-10 | Seguridad | Todos los enlaces externos con `target="_blank"` incluyen `rel="noopener noreferrer"` y política `referrer`. | Script `quality-audit.mjs` | Cumple |
| CHK-11 | SEO y Previsualización | Metadatos `<meta name="description">`, `canonical`, Open Graph (`og:*`) y `favicon.svg`. | Revisión de `index.html` | Cumple |
| CHK-12 | Automatización (CI) | Flujo de GitHub Actions configurado para ejecutar la auditoría en cada `push` o `pull_request`. | Revisión de `.github/workflows/quality-check.yml` | Cumple |
