# Revisión del recorrido industrial · 16 de diciembre de 2026

Se revisaron la página principal de diseño web industrial y las seis especialidades sobre la compilación estática. Se usó Chromium local, sin servicios de terceros ni limitación de red, con ventanas de 320 × 568, 390 × 844, 1024 × 768 y 1351 × 607.

## Controles

- Sin desborde horizontal de documento en los 28 recorridos. La barra de navegación móvil admite desplazamiento horizontal propio.
- axe-core con reglas wcag2a, wcag2aa y wcag21aa en el estado inicial de las siete páginas a 390 y 1351 px. Se corrigió la opacidad inicial en la entrada de la sección de testimonios. La última corrida no devolvió infracciones automáticas. Esto no certifica conformidad completa.
- Se inspeccionaron 139 referencias de enlaces y recursos del contenido principal. Los seis destinos externos de proyectos respondieron HTTP 200. Las pruebas de WhatsApp interceptaron la apertura en el navegador sin enviar mensajes.
- Se probaron los cuatro pasos de presupuesto, la propuesta, el reinicio, el rechazo de credenciales en la URL y la eliminación de parámetros y fragmentos en el diagnóstico.

## Rendimiento

Las observaciones locales de la portada industrial registraron LCP entre 152 y 544 ms y desplazamiento acumulado sin entradas recientes de hasta 0,025. La mayor duración de evento observada en las interacciones de muestra fue de 48 ms. Son mediciones de laboratorio de una visita por tamaño y no representan el INP de los visitantes ni el percentil 75 de campo.

La medición existente de la landing reporta LCP, CLS e INP mediante industrial_vital cuando el navegador y la etiqueta lo permiten. Para evaluar el efecto del despliegue, comparar en Search Console o CrUX ventanas de 28 días y separar celulares de escritorio. Si faltan datos por URL, identificar si el informe agrupa páginas o usa el origen completo.
