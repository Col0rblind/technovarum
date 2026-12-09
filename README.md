# TechNovarum — Página de Presentación

Sitio web estático de presentación para **TechNovarum** (servicios de cómputo, software, redes, cámaras de seguridad, venta de tecnología y asesorías en Durango, México), publicado en **GitHub Pages** y estructurado bajo buenas prácticas de calidad de software y documentación técnica.

## Estructura del Proyecto

```text
.
├── .github/workflows/quality-check.yml   # Integración continua (auditoría automática en GitHub Actions)
├── .nojekyll                             # Desactiva procesamiento Jekyll en GitHub Pages
├── index.html                            # Página principal (punto de entrada raíz en GitHub Pages)
├── TechNovarum.html                      # Redirección compatible hacia index.html
├── assets/
│   ├── css/styles.css                    # Hojas de estilo modulares (modo claro/oscuro, WCAG 2.1 AA)
│   ├── js/theme.js                       # Cambio de tema progresivo con persistencia local
│   └── img/
│       ├── favicon.svg                   # Ícono vectorial del sitio
│       ├── logo-light.webp               # Logotipo para tema claro
│       └── logo-dark.webp                # Logotipo para tema oscuro
├── docs/
│   ├── proceso-calidad.md                # Análisis formativo, marcos de trabajo y registro PSP
│   ├── arquitectura-y-mantenimiento.md   # Guía técnica para reducir la curva de aprendizaje
│   └── instrumentos/
│       ├── checklist-calidad-web.md      # Lista de verificación de calidad web
│       ├── matriz-casos-prueba.md        # Matriz de casos de prueba funcionales y de accesibilidad
│       └── rubrica-iso-25010.md          # Rúbrica de evaluación basada en ISO/IEC 25010
└── scripts/
    └── quality-audit.mjs                 # Herramienta TIC de auditoría automatizada (Node.js)
```

## Documentación Técnica e Instrumentos de Calidad

- [Proceso de Calidad de Software y Registro PSP](docs/proceso-calidad.md)
- [Guía de Arquitectura y Mantenimiento](docs/arquitectura-y-mantenimiento.md)
- [Lista de Verificación de Calidad Web](docs/instrumentos/checklist-calidad-web.md)
- [Matriz de Casos de Prueba](docs/instrumentos/matriz-casos-prueba.md)
- [Rúbrica de Evaluación ISO/IEC 25010](docs/instrumentos/rubrica-iso-25010.md)

## Verificación y Vista Previa Local

Requiere **Node.js** (versión 18 o superior; no requiere dependencias externas de npm).

1. **Ejecutar auditoría automática de calidad:**

   ```powershell
   node scripts/quality-audit.mjs
   ```

2. **Previsualizar el sitio localmente** (por ejemplo, con `npx serve` o servidor estático de Node):

   ```powershell
   npx serve .
   ```

## Despliegue en GitHub Pages

El repositorio está configurado para publicarse directamente desde la rama `main` (directorio raíz `/`):

- El archivo `.nojekyll` asegura la entrega directa de archivos estáticos sin transformaciones de Jekyll.
- `index.html` atiende la ruta raíz (`/`) y `TechNovarum.html` conserva compatibilidad mediante redirección automática hacia `index.html`.
- El flujo [`.github/workflows/quality-check.yml`](.github/workflows/quality-check.yml) valida automáticamente la calidad del código en cada `push` o `pull_request` sobre `main`.
