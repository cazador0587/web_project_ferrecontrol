import { Link } from "react-router-dom";

/**
 * Página informativa mínima para el enlace "Contacto" del menú.
 * No inventa teléfono, correo ni dirección: los datos de contacto
 * de la tienda se publicarán con el nuevo pie de página (siguiente
 * paso, ver README_REDISENO.md). Mientras tanto, dirige a lo que
 * sí existe: el catálogo y la cuenta del cliente.
 */
const Contacto = () => (
  <section className="info-page">
    <p className="info-page__eyebrow">FerreControl</p>
    <h1 className="info-page__title">Contacto</h1>
    <p className="info-page__description">
      ¿Necesitas ayuda con un pedido o con un producto? Por ahora puedes
      hacerlo desde tu cuenta: revisa tus pedidos, tu carrito y tu
      perfil, o explora el catálogo.
    </p>
    <p className="info-page__description">
      Los canales de contacto de la tienda (teléfono, correo y
      dirección) se publicarán junto con el nuevo pie de página.
    </p>

    <div className="info-page__actions">
      <Link className="home__link" to="/catalogo">
        Explorar catálogo
        <span aria-hidden="true">→</span>
      </Link>
      <Link className="home__secondary-link" to="/mis-pedidos">
        Mis pedidos
      </Link>
    </div>
  </section>
);

export default Contacto;
