# Manual de botones de Ideamos

## Estilo aprobado

- Opción 02, «Barrido extremo». Cápsula de radio 999 px en todos los CTA de texto del sitio.
- Padding horizontal fijo de **32 px a la izquierda y 32 px a la derecha**, también en mobile. Altura mínima de 52 px, con el texto centrado y el espacio vertical fijo.
- Poppins CTA, 11 px, peso 600, mayúsculas, tracking de 1 px. Los textos largos pueden envolver ambas líneas para ajustarse al espacio disponible.
- CTA principal relleno, con degradé 90° de `#ff3d00` a `#ff7a00` (44 %) y `#b51f00`.
- CTA secundario de borde naranja de 2 px (`#ff6509`), fondo transparente con tinte naranja del 2 %. Todo CTA que antes tenía forma distinta adopta esta cápsula de borde. Sobre fondo claro se usa texto oscuro para mantener la legibilidad.

## Cantidad y jerarquía

- Máximo dos CTA comerciales simultáneos por bloque de contenido, en desktop, tablet y mobile.
- Un CTA principal y, si aporta una alternativa concreta, un CTA secundario. Se eliminan las acciones repetidas de contacto al resolver grupos con exceso de botones.
- En módulos completos, los CTA aparecen al pie del contenido que los justifica, después del encabezado, la bajada y la grilla o el desarrollo. Las acciones de exploración, como «Ver todos los casos de éxito», usan la cápsula de borde aprobada.
- Los enlaces editoriales, la navegación, las tarjetas independientes de un catálogo y los controles de interacción conservan su función.

## Interacción

- Hover principal: degradé 90° de `#771000` a `#ff2900` (45 %) y `#ffad3e`. Hover secundario: el fondo toma el degradé cálido de la misma familia, adaptado a la superficie clara u oscura.
- Presionado: degradé más profundo. El botón mantiene ancho, alto, radio, padding, tracking y posición en los distintos estados.
- Transición cromática de 220 ms, sin escala, desplazamiento, rebote, cambio de tracking ni barridos automáticos.
- Foco visible: contorno de 2 px, desplazado 4 px. Estado deshabilitado claramente atenuado. Reduced motion elimina la transición.

## Alcance y mantenimiento

La regla es global y se aplica en todas las páginas, incluidas las internas fuera de la navegación, revisiones, casos de éxito, blog, formularios, catálogos, herramientas y páginas de servicios dinámicas. Los controles de interfaz (filtros, pestañas, selección de opciones, reproducción, botones de icono y cierre) conservan su sistema funcional.

La fuente de implementación es `app/site-cta.css`, importada desde el layout raíz. Las clases compartidas históricas se cubren ahí. Para un nuevo CTA con CSS modular, usar `site-cta` (relleno) o `site-cta site-cta-outline` (borde); añadir `site-cta-outline-light` si la superficie es clara. La hoja tiene prioridad sobre los overrides locales para evitar excepciones por ruta.
