"use client";
import { useState } from "react";
import s from "./kit.module.css";

const sheets: Record<string, [string, string[]]> = {
  "cuanto-cuesta-woocommerce-argentina": [
    "Costo de la tienda",
    [
      "Concepto;Inicial ARS;Mensual ARS;Anual ARS;Proveedor;Fecha de cotización",
      "Implementación",
      "Hosting",
      "Dominio",
      "Mantenimiento",
      "Extensiones",
      "Comisiones de cobro",
      "Carga de variantes",
    ],
  ],
  "cuanto-invertir-google-ads": [
    "Presupuesto y cierre de ventas",
    [
      "Mes;Pauta;Honorarios;Consultas;Ventas cobradas;Margen antes de publicidad;Ganancia objetivo",
      "Ejemplo;90000;0;18;6;240000;100000",
    ],
  ],
  "woocommerce-vs-tiendanube": [
    "Prueba de compra",
    [
      "Prueba;WooCommerce;Tiendanube;Requiere extensión;Costo anual",
      "Variantes y stock",
      "Promociones",
      "Retiro en tienda",
      "Precios mayoristas",
      "Exportar clientes y pedidos",
    ],
  ],
  "como-aparecer-en-chatgpt": [
    "Registro de búsquedas",
    [
      "Fecha;Pregunta sin marca;Página citada;Mención sin enlace;Dato correcto;Consulta comercial comprobada",
      "Ejemplo;¿Quién repara bombas en Pilar?;Sin fuente;Sí;Pendiente de validar;No",
    ],
  ],
  "cuando-desarrollar-sistema-a-medida": [
    "Evaluación de alternativas",
    [
      "Alternativa;Costo inicial;Gasto mensual;Horas de carga;Restricciones;Exportación de datos",
      "Mejorar planillas",
      "Software existente",
      "Desarrollo propio",
    ],
  ],
  "cuanto-cuesta-automatizar-con-ia": [
    "Costo de operación",
    [
      "Mes;Tareas;Minutos por tarea;Minutos de revisión;Costo por hora;Consumo;Soporte;Errores corregidos",
      "Ejemplo;300;6;1,2;8000;45000;0;Revisar",
    ],
  ],
  "integrar-tokko-broker-con-tu-web": [
    "Verificación de sincronización",
    [
      "Referencia;Estado en Tokko;Estado en la web;Moneda;Precio;Última revisión;Asesor;Consulta recibida",
      "P-304;Ejemplo en venta;Publicada;USD;158000;;Sucursal Palermo;Verificar referencia",
      "P-305;Ejemplo retirado;Comprobar baja en ficha y buscador",
    ],
  ],
  "como-conseguir-clientes-industriales": [
    "Seguimiento de oportunidades",
    [
      "Búsqueda;Página;Consulta;Responsable;Monto cotizado;Estado;Fecha de seguimiento",
      "Rodillo 600 mm;Rodillos de acero;20 unidades a Rosario",
    ],
  ],
  "cuanto-cuesta-una-web-industrial-en-argentina": [
    "Comparación de propuestas",
    [
      "Proveedor;Diseño;Productos;Fotos;Carga;Filtros;Integraciones;Mantenimiento;Total primer año",
      "Catálogo inicial;;20;Propias;Interna;Por familia;Sin conexión",
      "Catálogo filtrable;;250;Propias;Importación;Por medida;Consultar stock",
      "Portal B2B;;2000;Propias;Sincronizada;Por código;Precios por cliente",
    ],
  ],
  "como-aparecer-en-chatgpt-proveedores-industriales": [
    "Validación técnica",
    [
      "Fecha;Pregunta;Modelo;Afirmación;Fuente citada;Ficha vigente;Revisión técnica",
      "Ejemplo;¿Qué diámetro tiene el R600?;R600;76 mm;Registrar URL;Verificar plano B;Pendiente",
    ],
  ],
  "catalogo-tecnico-web-o-pdf": [
    "Control de versiones",
    [
      "Código;Ficha web;Revisión PDF;Fecha;Responsable;Próximo control",
      "R600;Comprobar el largo y diámetro;B;;Responsable de producto",
    ],
  ],
  "digitalizar-ventas-industriales-b2b": [
    "Prueba de pedidos",
    [
      "Caso;Cliente;Lista;Referencia;Cantidad;Stock;Autorización;Resolución",
      "Primera compra;Ejemplo;General;AR-300;4;Disponible;Revisar datos fiscales",
      "Reposición",
      "Faltante parcial;Ejemplo;Flota;GD-700 R2;12;11;Confirmar envío parcial",
      "Descuento excepcional",
    ],
  ],
  "cotizar-corte-laser-bajo-plano": [
    "Pedido de corte",
    [
      "Pieza;Revisión;Material;Espesor mm;Unidades;Terminación;Tolerancia;Archivo;Fecha requerida",
      "Soporte de ejemplo;B;Inoxidable;3;80;Plegado;A confirmar;soporte-B.dxf",
    ],
  ],
  "ficha-de-obra-para-licitaciones": [
    "Antecedente de obra",
    [
      "Campo;Completar;Fuente o autorización",
      "Nombre",
      "Comitente",
      "Ubicación",
      "Fechas",
      "Superficie",
      "Alcance exacto;;Contrato y acta de recepción",
      "Responsable y matrícula",
      "Foto general (enlace)",
      "Detalle técnico (enlace)",
      "Plano (enlace)",
      "Recepción y permisos",
    ],
  ],
  "catalogo-de-repuestos-por-serie": [
    "Repuestos por versión",
    [
      "Serie;Pieza;Código;Manual vigente;Estado;Validado por",
      "R-210;Rotor;RT;Ejemplo;Revisar",
      "R-211;Rotor;RT;Ejemplo;Revisar",
      "Sin placa;;;;Pedir foto y medidas",
    ],
  ],
  "portfolio-de-calculo-estructural": [
    "Ficha del estudio",
    [
      "Campo;Versión pública;Versión técnica;Autorización",
      "Proyecto",
      "Intervención;Ejemplo de cálculo de nave;Memoria y planos de estructura;Revisar con el comitente",
      "Autoría",
      "Criterio de cálculo",
      "Entregables",
      "Detalle gráfico",
      "Información reservada",
    ],
  ],
  "buscador-por-codigo-industrial": [
    "Pruebas del buscador",
    [
      "Entrada;Resultado esperado;Resultado obtenido;Unidad;Precio correcto",
      "AR300;AR-300",
      "AR 300;AR-300",
      "REF-A30;AR-300",
      "AR30O;Confirmar último carácter",
      "AR-300 y AR300;2 unidades",
      "REF-XX;Revisión manual",
    ],
  ],
  "cotizador-de-fletes-por-corredor": [
    "Cotización de fletes",
    [
      "Origen;Destino;Bultos;Peso real kg;Volumen m3;Horario de corte;Recargo;Excepción;Aprobación",
      "Buenos Aires;Rosario;2;400;3",
      "Buenos Aires;Fuera de zona;;;;;;Revisión manual",
    ],
  ],
};
export default function GuideKit({ id }: { id: string }) {
  const [pending, set] = useState(false);
  const item = sheets[id];
  if (!item) return null;
  const [name, rows] = item;
  return (
    <div className={s.kit}>
      {id === "cotizar-corte-laser-bajo-plano" && (
        <figure>
          <svg
            viewBox="0 0 360 160"
            role="img"
            aria-label="Ejemplo de soporte con dos perforaciones y línea de plegado"
          >
            <g stroke="currentColor" fill="none">
              <rect x="60" y="30" width="240" height="98" rx="6" />
              <circle cx="95" cy="55" r="11" />
              <circle cx="265" cy="55" r="11" />
              <path d="M60 24V9M300 24V9M60 14H153M207 14H300" />
              <path stroke="#fc6a15" strokeDasharray="6 4" d="M60 90H300" />
            </g>
            <g fill="currentColor" fontSize="13" textAnchor="middle">
              <text x="180" y="19">
                120 mm
              </text>
              <text x="180" y="83">
                Pliegue
              </text>
              <text x="180" y="150">
                Esquema ilustrativo · No fabricar
              </text>
            </g>
          </svg>
        </figure>
      )}
      {id === "como-aparecer-en-chatgpt" && (
        <p>
          La posibilidad de que un buscador lea una página, una mención de marca y una visita desde una cita son
          señales distintas.{" "}
          <a href="https://platform.openai.com/docs/bots">Consultar la documentación oficial de OpenAI</a>
        </p>
      )}
      {id === "integrar-tokko-broker-con-tu-web" && (
        <div className={s.flow}>
          <span>Tokko · P-304</span>
          <span>Ficha pública</span>
          <span>Consulta P-304</span>
        </div>
      )}
      {id === "catalogo-de-repuestos-por-serie" && (
        <p>
          Buscá la placa de identificación en la carcasa o el bastidor. Si está ilegible, compartí una foto y
          las medidas con posventa antes de elegir la pieza.
        </p>
      )}
      {id === "catalogo-tecnico-web-o-pdf" && (
        <p>
          Al consultar por R600, enviá el enlace a la ficha vigente y marcá la revisión del plano adjunto. Si
          cambia una tolerancia, reemplazá el archivo y registrá la fecha en la planilla.
        </p>
      )}
      {id === "cotizador-de-fletes-por-corredor" && (
        <>
          <label>
            <input type="checkbox" checked={pending} onChange={(e) => set(e.target.checked)} /> Fuera de
            cobertura o con retiro después del cierre
          </label>
          <p role="status">
            {pending
              ? "Revisión manual. No tomes el importe del simulador como tarifa válida. Confirmá la ruta y el próximo retiro."
              : "Para un envío estándar, verificá el mayor entre peso real y volumétrico."}
          </p>
        </>
      )}
      <details>
        <summary>Ver en pantalla · {name}</summary>
        <div className={s.tableWrap} tabIndex={0} role="region" aria-label={name}>
          <table>
            <thead><tr>{rows[0].split(";").map((field,i)=><th scope="col" key={i}>{field}</th>)}</tr></thead>
            <tbody>{rows.slice(1).map((row,i)=>{
              const cells=row.split(";");
              return <tr key={i}>{rows[0].split(";").map((_,j)=><td key={j}>{cells[j]||"—"}</td>)}</tr>
            })}</tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
