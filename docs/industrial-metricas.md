# Cómo evaluar la página industrial

En GA4, armá una exploración de embudo por sesión para la ruta /diseno-web-industrial/. Los eventos salen por la etiqueta existente. Para desglosar por parámetro, registrá las dimensiones personalizadas de evento que todavía no existan en la propiedad.

- industrial_project_select identifica el proyecto elegido a mano (project). Excluye la rotación automática. industrial_project registra el clic de salida (destination).
- industrial_comparison registra el inicio de un arrastre con puntero. industrial_ai_demo y industrial_simulator indican apertura o interacción. industrial_tool_cta enlaza la herramienta con el destino.
- industrial_planner_start indica la primera interacción. industrial_planner_step registra el paso mostrado, con 5 para la recomendación. industrial_planner_exit registra el último paso al salir de la página si el usuario todavía no pidió presupuesto. El navegador puede omitir pagehide. Contrastá los abandonos con la diferencia entre sesiones que alcanzaron cada paso.
- industrial_planner_request e industrial_diagnosis_request registran la intención de abrir WhatsApp. industrial_contact_intent incluye también esos clics, así que evitá sumarlos dos veces. placement indica el origen de la interacción.

Para medir consultas calificadas, ventas debe confirmar la recepción y registrar si el pedido encaja con los servicios de Ideamos y pasó a presupuesto. Una apertura de WhatsApp por sí sola no permite confirmar esos datos. No se registran URLs ingresadas, importes ni textos del mensaje como parámetros de las herramientas.

## Comparador Redmix

Las capturas corresponden a dos versiones del proyecto Redmix (23873a0 y la versión actual del sitio compilada en el entorno local). Ambas se tomaron a 1366 × 768. Se ilustran decisiones de diseño y no se atribuyen resultados comerciales a la comparación.
