import s from "./front.module.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export default function Front({ art }: { art: string }) {
  if (!["seo", "ads", "ia", "sistemas"].includes(art)) return null;
  return (
    <div className={s.scene} data-art={art} aria-hidden="true">
      {art === "sistemas" ? (
        <div className={s.erp}>
          <img alt="" fetchPriority="high" src={base + "/portfolio/assets/cover-glix.webp"} />
          <small>GLIX ERP · Proyecto de Ideamos</small>
          <div className={s.order}>
            <b>Pedido de ejemplo · 12 cajas</b>
            <div>
              <span>Ventas</span>
              <span>Stock reservado</span>
              <span>Despacho</span>
            </div>
          </div>
        </div>
      ) : art === "ia" ? (
        <div className={s.letter}>
          <div>
            <small>Pedido por correo · Ejemplo</small>
            <strong>“Mandame 12 cajas a Rosario para el viernes.”</strong>
          </div>
          <div>
            <small>Borrador para ventas</small>
            <b>
              12 cajas <i>Rosario</i>
            </b>
            <span>Entrega solicitada para el viernes</span>
            <div className={s.alert}>Falta confirmar el producto y la dirección</div>
          </div>
        </div>
      ) : art === "ads" ? (
        <div className={s.funnel}>
          <small>Ejemplo de campaña · Datos ficticios</small>
          <strong>“Service de calderas en Belgrano”</strong>
          {["Clics en el anuncio", "Consultas por WhatsApp", "Visitas contratadas"].map((label, i) => (
            <div key={label}>
              <b>{[120, 18, 6][i]}</b>
              {label}
            </div>
          ))}
          <p>Con $ 90.000 de pauta, cada venta costó $ 15.000 en anuncios.</p>
        </div>
      ) : (
        <div className={s.search}>
          <small>Ejemplo de búsqueda en Google</small>
          <div className={s.query}>
            <i />
            bombas de riego de 2 HP
          </div>
          <div className={s.result}>
            <small>Catálogo / Riego</small>
            <strong>Bombas de riego de 2 HP</strong>
            <span>Compará caudal y altura de elevación. Descargá la ficha de cada modelo.</span>
          </div>
          <div className={s.branches}>
            <span>Modelos</span>
            <span>Ficha técnica</span>
            <span>Distribuidores</span>
          </div>
        </div>
      )}
    </div>
  );
}
