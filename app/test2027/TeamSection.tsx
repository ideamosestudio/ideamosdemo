import CompactOrbitalSection from "./CompactOrbitalSection";

const teamCopy = {
  eyebrow: <span>INNOVACIÓN POR EXPERTOS</span>,
  title: <><span>Tecnología y diseño</span>{" "}<br />para que tu empresa{" "}<br />llegue más lejos</>,
  description: <>
    <b>Ideamos es un estudio con más de 10 años</b> de historia{" "}<br className="desktop-only" />
    y <b>miles de proyectos</b> para <b>clientes de todo el mundo.</b>{" "}<br className="desktop-only" />
    Nuestro equipo combina <b>diseño, desarrollo y marketing</b>{" "}<br className="desktop-only" />
    para que <b>más personas te encuentren y te elijan.</b>
  </>,
};

const shopCopy = {
  eyebrow: <span>UN EQUIPO DE ESPECIALISTAS</span>,
  title: <>
    Tecnología y diseño{" "}<br />
    para que <strong>vendas más</strong>{" "}<br />
    con tu <strong>tienda online</strong>
  </>,
  description: <>
    En Ideamos tenemos <b>más de 10 años de experiencia</b>{" "}<br className="desktop-only" />
    en diseño y desarrollo. <b>Creamos tu tienda a medida</b>{" "}<br className="desktop-only" />
    para que tus clientes encuentren lo que buscan{" "}<br className="desktop-only" />
    y puedan <b>comprarlo en pocos pasos.</b>
  </>,
  action: "QUIERO ASESORAMIENTO PARA MI TIENDA",
};

export default function TeamSection({ shop = false }: { shop?: boolean }) {
  return <CompactOrbitalSection copy={shop ? shopCopy : teamCopy} mobileOrbit liveSymbol={!shop} />;
}
