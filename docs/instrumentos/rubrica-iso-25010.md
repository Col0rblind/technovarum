# Instrumento 3: Rúbrica de Evaluación de Calidad (ISO/IEC 25010)

## Datos de Diligenciamiento

| Campo | Valor Diligenciado |
| :--- | :--- |
| **Proyecto** | TechNovarum — Página de presentación |
| **Estándar de referencia** | ISO/IEC 25010 (Calidad del Producto Software) |
| **Responsable de evaluación** | Isaac David (`Col0rblind`) |
| **Fecha de diligenciamiento** | 2026-12-08 |
| **Comparativa evaluada** | Línea Base (commit `62081fd`) vs. Versión Refactorizada v1.1 |

## Parámetros y Escala de Calificación

Para facilitar una evaluación objetiva y comprensible, cada característica del modelo ISO/IEC 25010 se califica de **0 a 2 puntos**:

- **0 — No cumple:** La característica presenta deficiencias críticas o ausencia total de controles.
- **1 — Cumple parcialmente:** Funciona en lo básico, pero presenta deuda técnica, fallos de estándar o falta de documentación.
- **2 — Cumple satisfactoriamente:** Satisface los criterios técnicos, documentales y de verificación definidos.

---

## Rúbrica Diligenciada (Antes vs. Después)

| Característica ISO/IEC 25010 | Criterio Evaluado en TechNovarum | Línea Base (`62081fd`) | Pts Base | Versión Refactorizada v1.1 | Pts Final | Observaciones de Cierre |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- |
| **1. Adecuación Funcional** | Presenta las 5 áreas de servicio, marcas y contacto directo con acceso desde la raíz `/`. | Contenido completo, pero sin `index.html` en `/` (daba 404 en raíz). | 1 | `index.html` en raíz `/`, navegación rápida y compatibilidad con `TechNovarum.html`. | 2 | Se conserva el 100 % del mensaje comercial sin errores de entrada. |
| **2. Eficiencia de Desempeño** | Peso del HTML inicial y separación de recursos estáticos cacheables. | Archivo monolítico de **79,854 bytes** con WebP Base64 incrustados. | 1 | `index.html` de **8,653 bytes** (-89.2 %) y WebP/CSS/JS externos cacheables. | 2 | Los navegadores ahora almacenan en caché los logotipos y estilos. |
| **3. Compatibilidad** | Despliegue en GitHub Pages, soporte móvil y preservación de rutas previas. | Solo respondía `/TechNovarum.html`; sin `.nojekyll` ni Open Graph. | 1 | Responden `/` y `/TechNovarum.html`, incluye `.nojekyll`, `safe-area` y Open Graph. | 2 | Verificado con servidor HTTP local (`200 OK` en todas las rutas). |
| **4. Usabilidad** | Contraste WCAG 2.1 AA, navegación por teclado y control de tema. | Botón claro en `2.53:1` y `.fab` oscuro en `1.98:1` (fallaban AA); sin `skip-link`. | 0 | Contraste $\ge 5.17:1$ en botones y `5.42:1` en `.fab`, `.skip-link` y toggle de tema. | 2 | Cumple criterios de legibilidad y accesibilidad en ambos temas. |
| **5. Fiabilidad** | Resiliencia ante ausencia de JS o almacenamiento local bloqueado. | Estática y funcional, pero sin soporte de cambio manual de tema. | 2 | Degradación elegante sin JS y manejo seguro `try/catch` en `localStorage`. | 2 | Mantiene disponibilidad total del contenido en cualquier navegador. |
| **6. Seguridad** | Enlaces externos seguros, sin estilos inline ni metadatos internos expuestos. | Tenía `<meta name="claude:search">`, 5 `style="..."` y `rel="noopener"` parcial. | 1 | Cero estilos inline, sin metadatos residuales, `rel="noopener noreferrer"` y `referrer`. | 2 | Reduce superficie de riesgo en navegación externa y CSP. |
| **7. Mantenibilidad** | Código modular, documentación técnica, instrumentos y pruebas automáticas. | Un solo archivo sin `README.md`, sin guías ni verificaciones. | 0 | Estructura modular, guías en `docs/`, 3 instrumentos y CI en GitHub Actions. | 2 | Disminuye la curva de aprendizaje para futuros cambios. |
| **8. Portabilidad** | Facilidad de publicación en GitHub Pages o cualquier servidor HTTP estático. | Dependía de invocar explícitamente `/TechNovarum.html`. | 1 | Portabilidad completa con rutas relativas, `index.html` y `.nojekyll`. | 2 | Listo para servir desde cualquier hosting estático sin compilación. |

---

## Resultado Global Diligenciado

| Indicador | Línea Base (`62081fd`) | Versión Refactorizada v1.1 |
| :--- | :---: | :---: |
| **Puntaje total obtenido** | **7 / 16** (43.8 %) | **16 / 16** (100 %) |
| **Nivel de madurez** | Básico / Monolítico | Estándar de Calidad Aprobado |

- **Conclusión de evaluación:** La aplicación del proceso de calidad elevó la puntuación de **7/16 a 16/16**, resolviendo por completo las brechas críticas en usabilidad (contraste WCAG) y mantenibilidad (modularización, documentación y pruebas automatizadas).
