import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import SeasonalLogo from "../../components/SeasonalLogo";
import { createPageMetadata } from "../../lib/seo";
import { WHATSAPP_URL } from "../../lib/whatsapp";
import PreviewContactForm from "./PreviewContactForm";
import styles from "./footer-test.module.css";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Prueba de footer integrado | Ideamos",
    description: "Vista de revisión de la propuesta de contacto y pie de página integrado de Ideamos.",
    path: "/footer-test/",
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export default function FooterTestPage() {
  return <main className={styles.page} id="inicio">
    <SiteHeader solid />
    <footer className={styles.footer} aria-labelledby="footer-test-title">
      <div className={styles.container}>
        <div className={styles.contactGrid}>
          <header className={styles.intro}>
            <p className={styles.eyebrow}>CONTACTO</p>
            <h1 id="footer-test-title">Hagamos algo <span>que se destaque</span></h1>
            <p className={styles.lead}>Contanos qué necesitás. Te respondemos con ideas concretas y próximos pasos.</p>
          </header>

          <div className={styles.formArea}>
            <PreviewContactForm />
          </div>

          <aside className={styles.direct} aria-label="Otras formas de contacto">
            <h2>¿Preferís conversar directamente?</h2>
            <a className={styles.contactLink} href="mailto:hola@ideamos.com.ar">hola@ideamos.com.ar</a>
            <a className={styles.contactLink} href="tel:+5491168758285">+54 9 11 6875-8285</a>
            <p className={styles.location}>Buenos Aires, Argentina</p>
            <a className="site-cta site-cta-outline" href={WHATSAPP_URL}>Chateá con un experto</a>
          </aside>
        </div>

        <div className={styles.footerGrid}>
          <div className={styles.brand}>
            <a href={asset("/")} aria-label="Ideamos, inicio"><SeasonalLogo /></a>
            <p>Diseño web y tiendas online para impulsar tu negocio.</p>
          </div>
          <nav className={styles.linkGroup} aria-label="Servicios">
            <h2>Servicios</h2>
            <a href={asset("/diseno-web-autoadministrable/")}>Diseño Web</a>
            <a href={asset("/tiendas-online/")}>Tiendas Online</a>
            <a href={asset("/marketing-digital/")}>Marketing Digital</a>
            <a href={asset("/posicionamiento-web/")}>Posicionamiento Web</a>
          </nav>
          <nav className={styles.linkGroup} aria-label="Explorar Ideamos">
            <h2>Explorá</h2>
            <a href={asset("/portfolio/")}>Portfolio</a>
            <a href={asset("/casos-de-exito/")}>Casos de éxito</a>
            <a href={asset("/contacto/")}>Contacto</a>
            <a href={asset("/blog/")}>Blog</a>
          </nav>
          <nav className={styles.linkGroup} aria-label="Redes sociales">
            <h2>Seguinos</h2>
            <a href="https://www.instagram.com/ideamosargentina/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://www.linkedin.com/company/64755212" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://www.facebook.com/ideamos.com.ar" target="_blank" rel="noopener noreferrer">Facebook</a>
          </nav>
        </div>

        <div className={styles.signature} aria-hidden="true">
          <img src={asset("/logos/ideamos-wordmark-outline.svg")} width="660" height="121" alt="" />
        </div>
        <div className={styles.bottom}>
          <small>© 2026 ESTUDIO IDEAMOS</small>
          <a href="#inicio">Volver arriba</a>
        </div>
      </div>
    </footer>
  </main>;
}
