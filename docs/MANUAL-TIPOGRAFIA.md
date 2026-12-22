# Manual tipográfico de Ideamos

## Jerarquía de las páginas internas

- El H1 de la portada ocupa el nivel principal de lectura. Los títulos de sección son siempre menores que el H1 visible en el mismo ancho de pantalla.
- Los H2 de contenido utilizan Gilroy ExtraBold, peso 800, 38–53 px en desktop, 30–36 px en tablet y 22–27 px en mobile. La altura de línea es de 1,02, 1,08 y 1,22 respectivamente.
- Los H2 de apoyo, como testimonios y preguntas frecuentes, utilizan 30–43 px en desktop, 27–32 px en tablet y 20–24 px en mobile. El cierre integrado utiliza su propia escala aprobada, detallada más abajo.
- Los H3 de tarjetas y proyectos utilizan Gilroy ExtraBold, 20–26 px en desktop, 20 px en tablet y 17–20 px en mobile. Las bajadas editoriales utilizan Roboto, con un tamaño menor al del título.
- La escala se verifica con tamaños calculados en el navegador, incluyendo pantallas de 320 px. La implementación de Diseño Web se encuentra en `app/service-heading-hierarchy.css` y la del módulo de casos compartido con Tiendas Online en `components/service-examples.module.css`.
- Los módulos completos de contenido utilizan el mismo encabezado editorial: eyebrow naranja en Poppins, H2 principal en Gilroy ExtraBold de peso 800 y bajada en Roboto. En módulos de ancho completo, los tres elementos se centran sobre el contenido. Los casos de éxito usan la misma escala de H2 que los demás módulos principales y sus proyectos conservan el nivel H3.
- El encabezado presenta el contenido. Los CTA se sitúan debajo de la grilla o del desarrollo del módulo, con el formato aprobado en el manual de botones. En módulos de dos columnas, la acción se ubica después del texto de su columna.

## Footer integrado

- Un único cierre compartido en todas las páginas del sitio, incluidas las landing pages, páginas ocultas, artículos y casos de éxito. Formulario de contacto, datos de contacto y navegación comparten la misma composición.
- Título «Hagamos algo que se destaque» de dos líneas con acento naranja. Gilroy ExtraBold, `clamp(38px, 3.65vw, 54px)` en desktop/tablet y `clamp(29px, 8vw, 38px)` en mobile. Eyebrow Poppins de 13 px y bajada Roboto de 16 px. Los encabezados de navegación son de 12 px.
- Fondo negro con glow naranja sutil y la trama vertical original de 1 px cada 8 px al 65 % de intensidad. Columnas de formulario y contacto en desktop, composición apilada en tablet y mobile. Los datos de contacto llevan íconos naranjas de correo, teléfono y pin de ubicación.
- CTA principal «Enviar consulta» y CTA de borde «Chateá con un experto». Ambos respetan el manual de botones y el formulario conserva el envío real y sus validaciones.
- El cierre conserva el logo de marca junto a la navegación. Los créditos y «Volver arriba» siguen directamente a los enlaces, separados por una línea sutil.
- Implementación compartida en `components/EditorialFooter.tsx` y `app/editorial-footer.css`.

## Puntuación de títulos

- Los títulos y subtítulos de portadas, secciones, tarjetas, proyectos y páginas editoriales se escriben sin punto final.
- En títulos de varias frases se conservan los puntos internos cuando son necesarios para la lectura. Se conservan también los signos de interrogación y exclamación.
- La regla se aplica en desktop y mobile a todas las rutas del sitio, incluidas las páginas internas fuera del menú, las revisiones, las herramientas comerciales, el blog y los casos de éxito. Los párrafos mantienen su puntuación habitual.
