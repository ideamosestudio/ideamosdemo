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
            <div className={styles.contactDetails}>
              <a className={styles.contactLink} href="mailto:hola@ideamos.com.ar">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                hola@ideamos.com.ar
              </a>
              <a className={styles.contactLink} href="tel:+5491168758285">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 16.5v3a2 2 0 0 1-2.2 2A18 18 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8L8.1 10.8a14 14 0 0 0 5.1 5.1l1.3-1.3a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 1.7 2Z" /></svg>
                +54 9 11 6875-8285
              </a>
              <p className={styles.location}>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
                Buenos Aires, Argentina
              </p>
            </div>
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
