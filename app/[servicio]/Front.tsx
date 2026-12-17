import s from "./front.module.css";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export default function Front({ art }: { art: string }) {
  if (!["seo", "ads", "ia", "sistemas"].includes(art)) return null;
  const ads = art === "ads";
  return (
    <div className={s.scene} data-art={art} aria-hidden="true">
      {art === "sistemas" ? (
        <div className={s.erp}>
          <img alt="" src={base + "/portfolio/assets/cover-glix.webp"} />
          <small>GLIX ERP · Proyecto de Ideamos</small>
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
            <span>Confirmar stock y costo de envío</span>
          </div>
        </div>
      ) : (
        <div className={s.search}>
          <small>{ads ? "Ejemplo de campaña" : "Ejemplo de búsqueda"}</small>
          <div className={s.query}>
            <i />
            {ads ? "service de calderas Belgrano" : "bombas de riego de 2 HP"}
          </div>
          <div className={s.result}>
            <small>{ads ? "Patrocinado · Servicio técnico" : "Catálogo / Riego"}</small>
            <strong>{ads ? "Reparación de calderas en Belgrano" : "Bombas de riego de 2 HP"}</strong>
            <span>
              {ads
                ? "Pedí una visita a domicilio. Consultá los horarios disponibles en tu barrio."
                : "Compará caudal y altura de elevación. Descargá la ficha de cada modelo."}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
