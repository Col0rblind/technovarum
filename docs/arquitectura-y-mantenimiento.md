# Arquitectura y Guía de Mantenimiento — TechNovarum

Esta guía técnica documenta la organización del código para que cualquier desarrollador pueda comprender, modificar y validar el sitio con una curva de aprendizaje mínima.

## 1. Arquitectura de Archivos

- **`index.html`:** Única fuente de verdad del contenido HTML. Se estructura en cuatro bloques semánticos:
  1. `<header class="hero">`: barra de navegación rápida, interruptor de tema, logotipo adaptable (`logo-l` / `logo-d`) y llamada a la acción principal.
  2. `<section id="servicios">`: cuadrícula responsiva (`.grid`) con 5 tarjetas de servicio (`.card`).
  3. `<section id="marcas">`: listado flexible (`.brands`) de proveedores y fabricantes.
  4. `<section id="contacto">` + `<footer>` + `.fab`: datos de contacto directo y botón flotante de WhatsApp.
- **`TechNovarum.html`:** Documento ligero de compatibilidad que redirige hacia `index.html` para no invalidar enlaces compartidos antes de la refactorización.
- **`assets/css/styles.css`:** Define variables CSS (*design tokens*) en `:root`, `@media (prefers-color-scheme: dark)` y `:root[data-theme="dark"]`.
- **`assets/js/theme.js`:** Mejora progresiva que sincroniza el botón `#theme-toggle` con `localStorage` y `prefers-color-scheme`. Si JavaScript está deshabilitado, el sitio sigue funcionando con las preferencias del sistema operativo.

## 2. Tokens de Diseño y Reglas de Contraste

Al modificar colores en `assets/css/styles.css`, respeta los umbrales de WCAG 2.1 AA:

- **Texto normal y botones:** contraste mínimo de **4.5:1** (`--ink` sobre `--bg`, `--muted` sobre `--bg2`, `--on-accent` sobre `--btn-a1` y `--btn-a2`).
- **Indicadores de foco y elementos gráficos:** contraste mínimo de **3.0:1** (`--focus` sobre `--bg`, ícono blanco sobre `--wa`).

## 3. Cómo Realizar Cambios Comunes sin Degradar la Calidad

1. **Agregar o editar servicios:** Edita un bloque `<article class="card">` dentro de `#servicios` en `index.html`. Si agregas una nota final en la tarjeta, usa `class="card-note"` en lugar de `style="..."`.
2. **Actualizar marcas:** Agrega o elimina elementos `<li>` dentro de `<ul class="brands">` en `index.html`.
3. **Actualizar datos de contacto:** Cambia el número en los enlaces `https://wa.me/...` (con código de país `52`) y en el bloque `<dl>` de `#contacto`. Mantén siempre `target="_blank" rel="noopener noreferrer"`.
4. **Reemplazar logotipos:** Sustituye `assets/img/logo-light.webp` y `assets/img/logo-dark.webp` manteniendo formato WebP optimizado y actualiza `width` / `height` en `index.html` si cambian las proporciones.

## 4. Lista de Verificación Previa al `git push`

Antes de publicar cambios hacia GitHub Pages:

```powershell
node scripts/quality-audit.mjs
```

Asegúrate de que el comando termine con código de salida `0` y sin mensajes `[FAIL]`.
