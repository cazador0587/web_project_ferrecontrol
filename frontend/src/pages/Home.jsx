import { useContext, useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useOutletContext,
} from "react-router-dom";
import {
  Gem,
  Headphones,
  Lock,
  Percent,
  ShieldCheck,
  Truck,
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products } from "../services/products";
import { cart } from "../services/cart";
import { AuthContext } from "../contexts/AuthContext";
import Toast from "../components/common/Toast";

const HOME_CATEGORIES = [
  {
    name: "Herramientas",
    image: "/images/products/mar-001.webp",
  },
  {
    name: "Materiales de construcción",
    image: "/images/products/mat-001.webp",
  },
  {
    name: "Electricidad",
    image: "/images/products/ele-001.webp",
  },
  {
    name: "Plomería",
    image: "/images/products/plo-001.webp",
  },
  {
    name: "Tornillería",
    image: "/images/products/tor-001.webp",
  },
  {
    name: "Pinturas",
    image: "/images/products/pin-001.webp",
  },
  {
    name: "Accesorios",
    image: "/images/products/acc-001.webp",
  },
  {
    name: "Seguridad",
    image: "/images/products/seg-001.webp",
  },
];

const FEATURED_PRODUCT_SKUS = ["MAR-001", "ELE-001", "SEG-001", "PIN-001"];

/**
 * Confianzas del hero (texto de la referencia). Son informativas: no
 * enlazan a ninguna página porque no hay sección de envíos ni de
 * promociones en el backend.
 */
const HERO_TRUST_ITEMS = [
  {
    icon: Truck,
    title: "Envíos seguros",
    description: "a todo el país",
  },
  {
    icon: ShieldCheck,
    title: "Compra confiable",
    description: "y segura",
  },
  {
    icon: Headphones,
    title: "Soporte",
    description: "personalizado",
  },
];

const TRUST_STRIP_ITEMS = [
  {
    icon: Gem,
    title: "Productos de calidad",
    description: "Marcas confiables",
  },
  {
    icon: Percent,
    title: "Precios competitivos",
    description: "Aprovecha nuestras ofertas",
  },
  {
    icon: Lock,
    title: "Compra segura",
    description: "Tus datos protegidos",
  },
  {
    icon: Headphones,
    title: "Atención personalizada",
    description: "Estamos para ayudarte",
  },
];

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [isFeaturedLoading, setIsFeaturedLoading] = useState(true);
  const [featuredError, setFeaturedError] = useState("");

  const outletContext = useOutletContext() ?? {};
  const openLoginModal = outletContext.openLoginModal;
  const { user } = useContext(AuthContext);

  const [addingProductIds, setAddingProductIds] = useState(() => new Set());
  const [addedProductIds, setAddedProductIds] = useState(() => new Set());
  const [cartError, setCartError] = useState("");

  useEffect(() => {
    const loadFeaturedProducts = async () => {
      try {
        const productData = await products.getAll();
        const productList = productData.products ?? [];

        const selectedProducts = FEATURED_PRODUCT_SKUS.map((sku) =>
          productList.find((product) => product.sku === sku),
        ).filter(Boolean);

        setFeaturedProducts(selectedProducts);
      } catch (error) {
        console.error("Error al cargar productos destacados:", error);

        setFeaturedError("No fue posible cargar los productos destacados.");
      } finally {
        setIsFeaturedLoading(false);
      }
    };

    loadFeaturedProducts();
  }, []);

  const location = useLocation();
  const navigate = useNavigate();

  const [registrationToast, setRegistrationToast] = useState(() =>
    Boolean(location.state?.registrationSuccess),
  );

  useEffect(() => {
    if (!location.state?.registrationSuccess) return;

    navigate(
      {
        pathname: location.pathname,
        search: location.search,
        hash: location.hash,
      },
      {
        replace: true,
        state: null,
      },
    );
  }, [
    location.pathname,
    location.search,
    location.hash,
    location.state,
    navigate,
  ]);

  const closeRegistrationToast = () => {
    setRegistrationToast(false);
  };

  /**
   * Agregar desde el home usa el mismo carrito del servidor que el
   * detalle (con tope por stock en el backend). El carrito exige
   * sesión: si no hay usuario, se abre el modal de inicio de sesión
   * en lugar de llamar a la API y mostrar un error 401.
   */
  const handleAddToCart = async (product) => {
    if (!user) {
      if (typeof openLoginModal === "function") {
        openLoginModal();
      }
      return;
    }

    if (product.stock === 0 || addingProductIds.has(product._id)) return;

    setCartError("");
    setAddingProductIds((current) => new Set(current).add(product._id));

    try {
      await cart.addItem(product._id, 1);

      setAddedProductIds((current) => new Set(current).add(product._id));
      window.dispatchEvent(new Event("ferrecontrol:cart-updated"));

      window.setTimeout(() => {
        setAddedProductIds((current) => {
          const next = new Set(current);
          next.delete(product._id);
          return next;
        });
      }, 2500);
    } catch (error) {
      setCartError(
        error?.message || "No fue posible agregar el producto al carrito.",
      );
    } finally {
      setAddingProductIds((current) => {
        const next = new Set(current);
        next.delete(product._id);
        return next;
      });
    }
  };

  return (
    <div className="home-page">
      {registrationToast && (
        <Toast
          message="¡Cuenta creada correctamente! Ya puedes iniciar sesión."
          onClose={closeRegistrationToast}
          duration={5000}
        />
      )}
      <section className="home" aria-labelledby="home-hero-title">
        <div className="home__content">
          <p className="home__eyebrow">Herramientas, materiales y más</p>
          <h1 className="home__title" id="home-hero-title">
            Todo para tus <span className="home__title-accent">proyectos</span>
          </h1>
          <p className="home__description">
            Construye, repara y mejora con productos de calidad al alcance de
            un clic.
          </p>
          <div className="home__actions">
            <Link className="home__link" to="/catalogo">
              Explorar catálogo
              <span aria-hidden="true">→</span>
            </Link>
            {/*
              No hay promociones en el backend, así que "Ver promociones"
              lleva al catálogo por ahora (ver README_REDISENO.md).
            */}
            <Link className="home__secondary-link" to="/catalogo">
              Ver promociones
            </Link>
          </div>

          {/*
            Corrección v2: la barra de confianza (Envíos seguros, Compra
            confiable, Soporte personalizado) vive DENTRO del hero, en la
            columna izquierda, debajo de los botones, como en la
            referencia. Antes estaba fuera de la sección, como tarjeta
            separada debajo del hero. La franja de confianza de más abajo
            (home-trust) se queda donde está.
          */}
          <div
            className="home__trust-bar"
            aria-label="Compra con confianza en FerreControl"
          >
            {HERO_TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div className="home__trust-item" key={item.title}>
                  <Icon
                    className="home__trust-icon"
                    size={28}
                    aria-hidden="true"
                  />
                  <span className="home__trust-content">
                    <strong className="home__trust-title">{item.title}</strong>
                    <span className="home__trust-description">
                      {item.description}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="home__visual">
          <div className="home__visual-decoration" aria-hidden="true"></div>
          <div className="home__image-frame">
            <img
              className="home__hero-image"
              src="/images/home/hero-tools-transparent.webp"
              alt="Herramientas y materiales de ferretería"
            />
          </div>
        </div>
      </section>

      <section
        className="home-categories"
        aria-labelledby="home-categories-title"
      >
        <div className="home-categories__header">
          <div>
            <p className="home-categories__eyebrow">Explora nuestro catálogo</p>

            <h2 className="home-categories__title" id="home-categories-title">
              Explora por categoría
            </h2>
          </div>

          <Link className="home-categories__catalog-link" to="/catalogo">
            Ver todas las categorías →
          </Link>
        </div>

        <div className="home-categories__grid">
          {HOME_CATEGORIES.map((category) => (
            <Link
              className="home-categories__item"
              key={category.name}
              to={`/catalogo?categoria=${encodeURIComponent(category.name)}`}
            >
              <div className="home-categories__image-wrapper">
                <img
                  className="home-categories__image"
                  src={category.image}
                  alt=""
                />
              </div>

              <span className="home-categories__name">{category.name}</span>

              <span className="home-categories__arrow" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="home-trust"
        id="sobre-nosotros"
        aria-label="Por qué comprar en FerreControl"
      >
        {TRUST_STRIP_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div className="home-trust__item" key={item.title}>
              <Icon
                className="home-trust__icon"
                size={26}
                aria-hidden="true"
              />
              <span className="home-trust__content">
                <strong className="home-trust__title">{item.title}</strong>
                <span className="home-trust__description">
                  {item.description}
                </span>
              </span>
            </div>
          );
        })}
      </section>

      <section className="home-featured" aria-labelledby="home-featured-title">
        <div className="home-featured__header">
          <div>
            <p className="home-featured__eyebrow">Selección FerreControl</p>

            <h2 className="home-featured__title" id="home-featured-title">
              Productos destacados
            </h2>

            <p className="home-featured__description">
              Descubre productos para construcción, reparación y mantenimiento.
            </p>
          </div>

          <Link className="home-featured__catalog-link" to="/catalogo">
            Ver todo el catálogo →
          </Link>
        </div>

        {isFeaturedLoading && (
          <p className="home-featured__status" role="status">
            Cargando productos destacados...
          </p>
        )}

        {!isFeaturedLoading && featuredError && (
          <p className="home-featured__status" role="alert">
            {featuredError}
          </p>
        )}

        {cartError && (
          <p className="home-featured__status" role="alert">
            {cartError}
          </p>
        )}

        {!isFeaturedLoading &&
          !featuredError &&
          featuredProducts.length > 0 && (
            <div className="home-featured__grid">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  variant="featured"
                  onAddToCart={handleAddToCart}
                  isAdding={addingProductIds.has(product._id)}
                  isAdded={addedProductIds.has(product._id)}
                />
              ))}
            </div>
          )}
      </section>

      <section className="home-promo" aria-label="Promociones destacadas">
        <article className="home-promo__card home-promo__card--tools">
          <img
            className="home-promo__image"
            src="/images/products/mar-001.webp"
            alt=""
            aria-hidden="true"
          />
          <div className="home-promo__content">
            <h2 className="home-promo__title">Herramientas para cada proyecto</h2>
            <p className="home-promo__description">
              Encuentra las mejores marcas y equípate como un profesional.
            </p>
            <Link
              className="home-promo__link home-promo__link--dark"
              to="/catalogo?categoria=Herramientas"
            >
              Ver herramientas →
            </Link>
          </div>
        </article>

        <article className="home-promo__card home-promo__card--paint">
          <img
            className="home-promo__image"
            src="/images/products/pin-001.webp"
            alt=""
            aria-hidden="true"
          />
          <div className="home-promo__content">
            <h2 className="home-promo__title">Dale color a tus ideas</h2>
            <p className="home-promo__description">
              Pinturas y accesorios para renovar tus espacios.
            </p>
            <Link
              className="home-promo__link home-promo__link--primary"
              to="/catalogo?categoria=Pinturas"
            >
              Ver pinturas →
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
};

export default Home;
