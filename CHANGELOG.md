# Registro de Cambios (Changelog)

## [No publicado] - En desarrollo

### Añadido
- **Documentación:** Se han añadido comentarios explicativos en español a la mayoría de los archivos en `src/app`, `src/components`, `src/lib` y `src/hooks`.
- **Arquitectura:** Se ha creado un archivo `architecture.md` (en la carpeta de documentación) con diagramas Mermaid de alto nivel y flujos de usuario.
- **Internacionalización:** Configuración inicial para idioma español en `layout.tsx`.

### Modificado
- **Estructura del Proyecto:** Organización de carpetas en `src/app` para soportar rutas dinámicas y grupos de rutas.
- **Componentes UI:** Ajustes en componentes de Shadcn/UI para adaptarlos al diseño (colores, bordes).

### Pendiente
- **Integración Backend:** La mayoría de las funcionalidades (Chat, Feed, Pedidos) usan datos simulados (`mockData`). Falta conectar con Firestore real.
- **Pagos:** La integración con Stripe está en modo de prueba/UI. Falta la lógica de backend (Server Actions/API Routes).
- **Validación:** Pruebas exhaustivas de flujos de usuario.
