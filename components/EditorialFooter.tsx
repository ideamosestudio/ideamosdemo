import FooterLinks from "./FooterLinks";
import SeasonalLogo from "./SeasonalLogo";
import ContactLeadForm from "./ContactLeadForm";
import DarkGridBackground from "./DarkGridBackground";
import { WHATSAPP_URL } from "../lib/whatsapp";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export default function EditorialFooter({ standalone = false }: { standalone?: boolean } = {}) {
  const Title = standalone ? "h1" : "h2";
  const Subheading = standalone ? "h2" : "h3";

  return <footer className="editorial-footer">
    <DarkGridBackground />
    <div className="ef-container" id="contacto">
      <div className="ef-contact-grid">
        <header className="ef-intro">
          <p className="ef-eyebrow">CONTACTO</p>
          <Title className="ef-title">Hagamos algo <span>que se destaque</span></Title>
          <p className="ef-lead">Contanos qué necesitás. Te respondemos con ideas concretas y próximos pasos.</p>
        </header>

        <div className="ef-form-area">
          <ContactLeadForm />
        </div>

        <aside className="ef-direct" aria-label="Otras formas de contacto">
          <Subheading>¿Preferís conversar directamente?</Subheading>
          <div className="ef-contact-details">
            <a className="ef-contact-link" href="mailto:hola@ideamos.com.ar">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              hola@ideamos.com.ar
            </a>
            <a className="ef-contact-link" href="tel:+5491168758285">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 16.5v3a2 2 0 0 1-2.2 2A18 18 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8L8.1 10.8a14 14 0 0 0 5.1 5.1l1.3-1.3a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 1.7 2Z" /></svg>
              +54 9 11 6875-8285
            </a>
            <p className="ef-location">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
              Buenos Aires, Argentina
            </p>
          </div>
          <a className="site-cta site-cta-outline" href={WHATSAPP_URL} aria-label="Chateá con un experto por WhatsApp">Chateá con un experto</a>
        </aside>
      </div>

      <div className="ef-navigation">
        <div className="ef-brand">
          <a href={asset("/")} aria-label="Ideamos, inicio"><SeasonalLogo /></a>
          <p>Diseño web y tiendas online para impulsar tu negocio.</p>
        </div>
        <nav className="ef-link-group" aria-label="Servicios">
          <FooterLinks title="Servicios" standalone={standalone}>
            <a href={asset("/diseno-web-autoadministrable/")}>Diseño Web</a>
            <a href={asset("/tiendas-online/")}>Tiendas Online</a>
            <a href={asset("/marketing-digital/")}>Marketing Digital</a>
            <a href={asset("/posicionamiento-web/")}>Posicionamiento Web</a>
          </FooterLinks>
        </nav>
        <nav className="ef-link-group" aria-label="Explorar Ideamos">
          <FooterLinks title="Explorá" standalone={standalone}>
            <a href={asset("/portfolio/")}>Portfolio</a>
            <a href={asset("/casos-de-exito/")}>Casos de éxito</a>
            <a href={asset("/contacto/")}>Contacto</a>
            <a className="footer-blog-link" href={asset("/blog/")}>Blog</a>
          </FooterLinks>
        </nav>
        <nav className="ef-link-group" aria-label="Redes sociales">
          <Subheading>Seguinos</Subheading>
          <a href="https://www.instagram.com/ideamosargentina/" target="_blank" rel="noopener noreferrer" aria-label="Ideamos en Instagram">
            <img width="23" height="23" loading="lazy" src={asset("/icons/instagram.svg")} alt="" />
            <span>Instagram</span>
          </a>
          <a href="https://www.linkedin.com/company/64755212" target="_blank" rel="noopener noreferrer" aria-label="Ideamos en LinkedIn">
            <img width="23" height="23" loading="lazy" src={asset("/icons/linkedin.svg")} alt="" />
            <span>LinkedIn</span>
          </a>
          <a href="https://www.facebook.com/ideamos.com.ar" target="_blank" rel="noopener noreferrer" aria-label="Ideamos en Facebook">
            <img width="23" height="23" loading="lazy" src={asset("/icons/facebook.svg")} alt="" />
            <span>Facebook</span>
          </a>
        </nav>
      </div>

      <div className="ef-bottom">
        <small>© 2026 ESTUDIO IDEAMOS</small>
        <a href="#inicio" aria-label="Volver arriba">
          <img width="24" height="24" loading="lazy" src={asset("/icons/chevron-up.svg")} alt="" />
          <span>Volver arriba</span>
        </a>
      </div>
    </div>
  </footer>;
}
