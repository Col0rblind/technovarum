# Proceso de Calidad de Software — TechNovarum

## 1. Análisis del Componente Formativo

Las buenas prácticas de calidad constituyen un conjunto sistemático de métodos, estándares y técnicas orientados a optimizar las actividades del ciclo de vida del desarrollo de software. Incluso en proyectos pequeños o de alcance informativo —como una página de presentación publicada en GitHub Pages—, aplicar ingeniería de software y mantener documentación técnica clara produce beneficios medibles:

- **Reducción de defectos tempranos:** Estandarizar el marcado, el contraste visual y el manejo de recursos evita fallos de accesibilidad, enlaces rotos o problemas de despliegue antes de publicar.
- **Accesibilidad de la información y menor curva de aprendizaje:** Una estructura modular acompañada de guías de arquitectura e instrumentos reutilizables permite que cualquier integrante o colaborador comprenda el proyecto, localice archivos y realice cambios seguros en minutos.
- **Mantenibilidad sostenible:** Separar contenido (HTML), presentación (CSS), comportamiento (JS) y recursos gráficos (WebP/SVG) elimina la fragilidad de archivos monolíticos.

## 2. Selección de Buenas Prácticas según Marcos de Trabajo

| Marco / Estándar | Propósito en el Proyecto | Prácticas Seleccionadas |
| :--- | :--- | :--- |
| **ISO/IEC 25010** | Modelo de calidad del producto software. | Evaluación integral en 8 características (adecuación funcional, desempeño, compatibilidad, usabilidad, fiabilidad, seguridad, mantenibilidad y portabilidad). |
| **PSP (Personal Software Process)** | Disciplina individual para planear, medir y mejorar el trabajo técnico. | Registro estructurado de planeación, diseño, revisión de defectos en línea base, codificación, pruebas y postmortem con métricas. |
| **W3C HTML5 / CSS3** | Interoperabilidad y validez del código web. | Semántica HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`), atributos dimensionales en imágenes, tokens CSS (`:root`). |
| **WCAG 2.1 (Nivel AA)** | Accesibilidad universal. | Contraste $\ge 4.5:1$ en texto/botones y $\ge 3:1$ en foco visible, enlace `skip-link`, `prefers-reduced-motion`, atributos `aria-*`. |
| **OWASP (Guía básica estática)** | Seguridad en enlaces y presentación. | Atributo `rel="noopener noreferrer"` en `target="_blank"`, política `referrer`, eliminación de estilos `style="..."` en línea y metadatos internos. |
| **Git / GitHub Pages & CI** | Control de versiones y entrega confiable. | Punto de entrada `index.html`, archivo `.nojekyll`, compatibilidad de rutas y verificación automática con GitHub Actions. |

## 3. Flujo de Trabajo y Herramientas TIC Utilizadas

Para diseñar los instrumentos y ejecutar las verificaciones se emplearon herramientas TIC integradas al repositorio:

- **Markdown + Mermaid:** Diseño de instrumentos documentales versionados junto al código.
- **Node.js (`scripts/quality-audit.mjs`):** Herramienta automatizada de análisis estático y cálculo matemático de contraste WCAG 2.1.
- **GitHub Pages + GitHub Actions:** Despliegue estático y ejecución continua de la auditoría en la nube.

```mermaid
flowchart LR
    A["1. Planeación PSP"] --> B["2. Revisión de Línea Base"]
    B --> C["3. Diseño Modular y WCAG"]
    C --> D["4. Refactorización HTML/CSS/JS"]
    D --> E["5. Auditoría TIC (quality-audit.mjs)"]
    E -->|Fallo| D
    E -->|Aprobado| F["6. Documentación y Postmortem"]
    F --> G["7. Despliegue GitHub Pages + CI"]
```

## 4. Aplicación del Proceso Personal de Desarrollo de Software (PSP)

### 4.1 Planeación

- **Objetivo:** Elevar la calidad técnica y documental de la página `TechNovarum.html` (commit inicial `62081fd`) sin alterar la identidad visual ni el contenido comercial.
- **Alcance:** Extracción de recursos binarios, modularización de código, corrección de accesibilidad y SEO, creación de instrumentos de calidad, documentación técnica y automatización de pruebas.

### 4.2 Diseño y Revisión de la Línea Base (Detección de Defectos)

Al inspeccionar el archivo original `TechNovarum.html` (`79,854` bytes, `182` líneas) se identificaron los siguientes defectos:

| ID Defecto | Fase de Origen | Tipo / Categoría | Descripción del Defecto Detectado | Acción Correctiva Aplicada |
| :--- | :--- | :--- | :--- | :--- |
| DEF-01 | Codificación | Despliegue / Portabilidad | Ausencia de `index.html` en raíz; GitHub Pages solo servía la ruta `/TechNovarum.html`. | Creación de `index.html` como entrada principal, `.nojekyll` y redirección compatible en `TechNovarum.html`. |
| DEF-02 | Diseño | Mantenibilidad / Rendimiento | Archivo monolítico de 79,854 bytes con CSS inline y dos WebP en Base64 (33,792 y 35,288 caracteres) no cacheables. | Extracción a `assets/img/logo-light.webp`, `assets/img/logo-dark.webp`, `assets/css/styles.css` y `assets/js/theme.js`. |
| DEF-03 | Diseño | Accesibilidad (WCAG 2.1 AA) | Contraste insuficiente en `.btn.main` modo claro (`#ffffff` sobre `#1fb0dc` = `2.53:1`) y en `.fab` modo oscuro (`#ffffff` sobre `#25d366` = `1.98:1`). | Ajuste de tokens `--btn-a1`/`--btn-a2` (`#1474a4`/`#115d9e`, $\ge 5.17:1$), `--focus` (`#1474a4`) y `--wa` (`#0f7a3f`). |
| DEF-04 | Codificación | Higiene / Seguridad | Presencia de `<meta name="claude:search">`, 5 atributos `style="..."` en línea y `rel="noopener"` sin `noreferrer`. | Eliminación de metadato residual, migración a clases CSS y actualización a `rel="noopener noreferrer"`. |
| DEF-05 | Diseño | Usabilidad / Accesibilidad | Sin `skip-link` para teclado, sin navegación superior y selector CSS `data-theme` sin control interactivo. | Incorporación de `.skip-link`, barra superior discreta y script progresivo `assets/js/theme.js`. |
| DEF-06 | Documentación | Mantenibilidad | Ausencia total de `README.md`, documentación técnica e instrumentos de prueba. | Creación de `README.md`, guías en `docs/`, instrumentos en `docs/instrumentos/` y auditoría CI. |

### 4.3 Codificación, Pruebas y Postmortem (Métricas Comparativas)

| Métrica | Línea Base (`62081fd`) | Post-Mejora | Variación / Resultado |
| :--- | :--- | :--- | :--- |
| Tamaño del documento HTML principal | 79,854 bytes (`TechNovarum.html`) | 8,653 bytes (`index.html`) | Reducción de 89.2 % en HTML inicial |
| Recursos multimedia externos cacheables | 0 | 3 (`logo-light.webp`, `logo-dark.webp`, `favicon.svg`) | Caché HTTP habilitada |
| Estilos inline (`style="..."`) | 5 ocurrencias | 0 ocurrencias | Eliminados al 100 % |
| Contraste mínimo en botón primario (claro) | `2.53:1` (Falla AA) | `5.17:1` (Aprueba AA) | +104 % en ratio de contraste |
| Contraste en botón flotante WhatsApp (oscuro) | `1.98:1` (Falla AA) | `5.42:1` (Aprueba AA) | Cumplimiento total en ambos temas |
| Verificaciones automatizadas aprobadas | 0 (sin pruebas) | 50 aprobadas / 0 fallidas (`quality-audit.mjs`) | Cobertura automatizada en CI |
