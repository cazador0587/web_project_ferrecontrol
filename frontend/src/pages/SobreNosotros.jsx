import { Link } from "react-router-dom";
import { Gem, Headphones, Lock, Percent } from "lucide-react";

/**
 * Página informativa mínima para el enlace "Sobre nosotros" del menú.
 * Solo usa texto que ya existe en el home (hero y confianzas) y las
 * categorías reales del catálogo. No inventa historia, dirección,
 * teléfono ni fechas: eso se completa con el rediseño del pie de
 * página (siguiente paso, ver README_REDISENO.md).
 */
const SobreNosotros = () => (
  <section className="info-page">
    <p className="info-page__eyebrow">FerreControl</p>
    <h1 className="info-page__title">Sobre nosotros</h1>
    <p className="info-page__description">
      FerreControl es tu ferretería en línea. Construye, repara y mejora
      con productos de calidad al alcance de un clic.
    </p>
    <p className="info-page__description">
      Aquí encuentras herramientas, materiales de construcción,
      electricidad, plomería, tornillería, pinturas, accesorios y
      seguridad, para cada proyecto.
    </p>

    <div className="info-page__highlights">
      <div className="info-page__highlight">
        <Gem size={24} aria-hidden="true" />
        <strong>Productos de calidad</strong>
        <span>Marcas confiables</span>
      </div>
      <div className="info-page__highlight">
        <Percent size={24} aria-hidden="true" />
        <strong>Precios competitivos</strong>
        <span>Aprovecha nuestras ofertas</span>
      </div>
      <div className="info-page__highlight">
        <Lock size={24} aria-hidden="true" />
        <strong>Compra segura</strong>
        <span>Tus datos protegidos</span>
      </div>
      <div className="info-page__highlight">
        <Headphones size={24} aria-hidden="true" />
        <strong>Atención personalizada</strong>
        <span>Estamos para ayudarte</span>
      </div>
    </div>

    <Link className="home__link" to="/catalogo">
      Explorar catálogo
      <span aria-hidden="true">→</span>
    </Link>
  </section>
);

export default SobreNosotros;
