# CROE - prototipo frontend

## Cómo probarlo
1. Abrir la carpeta `frontend` con Visual Studio Code.
2. Instalar la extensión **Live Server**.
3. Abrir `frontend/index.html` y elegir **Open with Live Server**.
4. Probar los enlaces del menú y el botón de menú en una ventana angosta.

## Estructura
- `frontend/components/sidebar.html`: menú reutilizable.
- `frontend/assets/css/style.css`: estilos del menú y layout de demostración.
- `frontend/assets/js/sidebar.js`: carga del componente, enlace activo y menú móvil.

El prototipo utiliza Bootstrap 5 desde CDN. Para un despliegue interno sin dependencia de Internet, más adelante descargaremos Bootstrap y lo serviremos localmente.

Las páginas adicionales son placeholders para probar la navegación. Los enlaces que todavía no tienen pantalla implementada se completarán a medida que avancemos.
