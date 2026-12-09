# Matriz de Casos de Prueba — TechNovarum

- **Versión evaluada:** Refactorización v1.1 (rama `main`)
- **Ambiente de prueba:** Servidor HTTP local sobre Node.js + Auditoría estática automatizada (`scripts/quality-audit.mjs`)

| ID | Módulo / Elemento | Precondiciones | Pasos de Ejecución | Resultado Esperado | Tipo de Prueba | Estado |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| CP-01 | Carga de página principal (`index.html`) | Servidor web activo en raíz del proyecto. | Solicitar `GET /` o `GET /index.html`. | Respuesta HTTP `200 OK`, renderiza encabezado, servicios, marcas, contacto y pie de página. | Funcional / Despliegue | Aprobado (HTTP 200) |
| CP-02 | Compatibilidad de ruta previa (`TechNovarum.html`) | Servidor web activo en raíz del proyecto. | Solicitar `GET /TechNovarum.html`. | Respuesta HTTP `200 OK` con `<meta http-equiv="refresh" content="0; url=index.html">` y enlace manual funcional. | Compatibilidad | Aprobado (HTTP 200) |
| CP-03 | Carga de recursos estáticos | Navegador o cliente HTTP conectado al servidor local. | Solicitar `assets/css/styles.css`, `assets/js/theme.js`, `assets/img/logo-light.webp`, `assets/img/logo-dark.webp`, `assets/img/favicon.svg`. | Todos los recursos responden `200 OK` sin errores 404. | Integración / Recursos | Aprobado (HTTP 200) |
| CP-04 | Navegación interna y enlace de salto | Página cargada en navegador. | Pulsar `Tab` al cargar la página y activar `Saltar al contenido principal`; navegar por `Servicios`, `Marcas` y `Contacto`. | El foco salta a `#contenido` y cada ancla desplaza hacia la sección correspondiente con foco visible. | Accesibilidad (WCAG) | Verificado en código / Pendiente visual |
| CP-05 | Cambio de tema Claro / Oscuro | Página cargada con JS habilitado. | Hacer clic en el botón `#theme-toggle` y recargar. | Cambia `data-theme` entre `light` y `dark`, actualiza `aria-pressed`, alterna el logotipo correspondiente y persiste en `localStorage`. | Funcional / Usabilidad | Verificado en código / Pendiente visual |
| CP-06 | Degradación elegante sin JS | Navegador con JavaScript deshabilitado. | Cargar `index.html` y alternar preferencia del sistema (`prefers-color-scheme`). | La página muestra todo el contenido, estilos y logotipo acorde al sistema operativo sin bloqueos. | Fiabilidad | Verificado en CSS / Pendiente visual |
| CP-07 | Enlaces de contacto (WhatsApp y Correo) | Página cargada. | Inspeccionar atributos de los botones WhatsApp, FAB y correo `mailto:`. | Enlaces `wa.me/526183224704` con `target="_blank"` y `rel="noopener noreferrer"`; correo `mailto:technovarum@gmail.com`. | Funcional / Seguridad | Aprobado (Automatizado) |
| CP-08 | Contraste de color WCAG 2.1 AA | Tokens de color en `assets/css/styles.css`. | Ejecutar `node scripts/quality-audit.mjs`. | Todos los pares evaluados alcanzan $\ge 4.5:1$ en texto/botones y $\ge 3.0:1$ en foco visible. | Accesibilidad / Automatizada | Aprobado (Automatizado) |
