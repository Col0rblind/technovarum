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
│   ├── arquitectura-y-mantenimiento.md   # Guía técnica y procedimiento operativo estándar
│   ├── evaluacion-proceso-desarrollo.md  # Evaluación del proceso, nueva secuencia y ajustes aplicados
│   └── instrumentos/
│       ├── checklist-calidad-web.md      # Lista de verificación de calidad web
│       ├── matriz-casos-prueba.md        # Matriz de casos de prueba funcionales y de accesibilidad
│       └── rubrica-iso-25010.md          # Rúbrica de evaluación basada en ISO/IEC 25010
├── .githooks/
│   └── pre-commit                        # Control operativo automático previo al commit
├── package.json                          # Comandos estándar (npm run audit, npm run hooks:install)
└── scripts/
    └── quality-audit.mjs                 # Herramienta TIC de auditoría automatizada (Node.js)
```

## Documentación Técnica e Instrumentos de Calidad

- [Documento Técnico de Calidad de Software (Portada, PSP, Instrumentos y Conclusiones)](docs/proceso-calidad.md)
- [Evaluación y Ajuste del Proceso de Desarrollo de Software](docs/evaluacion-proceso-desarrollo.md)
- [Guía de Arquitectura y Mantenimiento](docs/arquitectura-y-mantenimiento.md)
- [Instrumento 1: Lista de Verificación de Calidad Web (Diligenciada)](docs/instrumentos/checklist-calidad-web.md)
- [Instrumento 2: Matriz de Casos de Prueba (Diligenciada)](docs/instrumentos/matriz-casos-prueba.md)
- [Instrumento 3: Rúbrica de Evaluación ISO/IEC 25010 (Diligenciada)](docs/instrumentos/rubrica-iso-25010.md)

## Verificación y Vista Previa Local

Requiere **Node.js** (versión 18 o superior; no requiere dependencias externas de npm).

1. **Activar control operativo previo al commit (una sola vez):**

   ```powershell
   npm run hooks:install
   ```

2. **Ejecutar auditoría automática de calidad:**

   ```powershell
   npm run audit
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
