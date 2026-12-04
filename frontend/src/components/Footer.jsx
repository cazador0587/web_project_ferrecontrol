import { Link } from "react-router-dom";
import BrandMark from "./BrandMark";

/**
 * Iconos de redes como SVG inline propios: lucide-react (v1.61,
 * la versión del proyecto) ya no exporta iconos de marca
 * (Facebook, Instagram, YouTube), así que se dibujan aquí con
 * `currentColor` para que hereden el color del enlace.
 */
const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const InstagramIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const YoutubeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

/**
 * Footer completo (corrección v3, según la referencia).
 *
 * Sustituye la línea única centrada ("FerreControl © Fernando
 * Salvador") por 4 columnas: marca + redes, enlaces rápidos, ayuda
 * y métodos de pago, con barra inferior de copyright.
 *
 * Compatibilidad: el prop `text` se mantiene como opcional ignorado
 * para no romper layouts que lo pasaban (PublicLayout lo pasaba;
 * AdminLayout y ClientLayout ya usaban <Footer /> sin prop).
 *
 * Decisiones de contenido (sin inventar datos):
 * - Redes sociales: los href apuntan a /contacto como marcador.
 *   Fernando debe reemplazarlos por sus perfiles reales antes de
 *   publicar (ver README_REDISENO.md §9).
 * - Métodos de pago: solo insignias visuales. La app aún no tiene
 *   pasarela de pago (sin integración; el envío está fijo en 0),
 *   así que no deben presentarse como pago real.
 * - Ayuda: NO enlaza a /login porque esa ruta no existe en
 *   AppRouter (está comentada; el inicio de sesión es el modal
 *   que se abre desde "Cuenta" en el header). En su lugar enlaza
 *   a /registro, que sí es ruta real.
 */
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__content">
        <div className="footer__grid">
          <div className="footer__column footer__brand">
            <Link className="footer__brand-link" to="/" aria-label="FerreControl, ir al inicio">
              <BrandMark className="footer__brand-mark" />
              <span className="footer__brand-name">FerreControl</span>
            </Link>
            <p className="footer__description">
              Tu ferretería en línea: herramientas, materiales y más para
              tus proyectos.
            </p>
            <div className="footer__social">
              <Link
                className="footer__social-link"
                to="/contacto"
                aria-label="Facebook de FerreControl (perfil por publicar)"
              >
                <FacebookIcon />
              </Link>
              <Link
                className="footer__social-link"
                to="/contacto"
                aria-label="Instagram de FerreControl (perfil por publicar)"
              >
                <InstagramIcon />
              </Link>
              <Link
                className="footer__social-link"
                to="/contacto"
                aria-label="YouTube de FerreControl (canal por publicar)"
              >
                <YoutubeIcon />
              </Link>
            </div>
          </div>

          <nav className="footer__column" aria-label="Enlaces rápidos">
            <h3 className="footer__title">Enlaces rápidos</h3>
            <ul className="footer__links">
              <li>
                <Link className="footer__link" to="/">
                  Inicio
                </Link>
              </li>
              <li>
                <Link className="footer__link" to="/catalogo">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link className="footer__link" to="/sobre-nosotros">
                  Sobre nosotros
                </Link>
              </li>
              <li>
                <Link className="footer__link" to="/contacto">
                  Contacto
                </Link>
              </li>
            </ul>
          </nav>

          <nav className="footer__column" aria-label="Ayuda">
            <h3 className="footer__title">Ayuda</h3>
            <ul className="footer__links">
              <li>
                <Link className="footer__link" to="/mis-pedidos">
                  Mis pedidos
                </Link>
              </li>
              <li>
                <Link className="footer__link" to="/carrito">
                  Carrito
                </Link>
              </li>
              <li>
                <Link className="footer__link" to="/registro">
                  Registrarse
                </Link>
              </li>
              <li>
                <Link className="footer__link" to="/contacto">
                  Contacto
                </Link>
              </li>
            </ul>
          </nav>

          <div className="footer__column">
            <h3 className="footer__title">Métodos de pago</h3>
            <div className="footer__payments">
              <span className="footer__payment-badge">VISA</span>
              <span className="footer__payment-badge">Mastercard</span>
              <span className="footer__payment-badge">AMEX</span>
              <span className="footer__payment-badge">PayPal</span>
            </div>
            <p className="footer__payments-note">
              Compra segura: tus datos están protegidos.
            </p>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="footer__bottom-content">
          <p className="footer__bottom-text">© 2026 FerreControl</p>
          <p className="footer__bottom-text">FerreControl © Fernando Salvador</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
