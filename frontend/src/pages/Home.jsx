import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products } from "../services/products";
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

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [isFeaturedLoading, setIsFeaturedLoading] = useState(true);
  const [featuredError, setFeaturedError] = useState("");

  useEffect(() => {
    const loadFeaturedProducts = async () => {
      try {
        const productData = await products.getAll();
        const productList = productData.products ?? [];

        const selectedProducts = FEATURED_PRODUCT_SKUS
          .map((sku) =>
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
            Construye, repara y mejora con herramientas, materiales y accesorios
            para cada proyecto.
          </p>
          <div className="home__actions">
            <Link className="home__link" to="/catalogo">
              Explorar catálogo
              <span aria-hidden="true">→</span>
            </Link>
            <a className="home__secondary-link" href="#home-categories-title">
              Ver categorías
            </a>
          </div>
        </div>
        <div className="home__showcase">
          <div
            className="home__highlights"
            aria-label="Explora nuestras categorías"
          >
            <Link
              className="home__highlight"
              to="/catalogo?categoria=Herramientas"
            >
              <span className="home__highlight-icon" aria-hidden="true">
                ⚒
              </span>
              <span className="home__highlight-content">
                <strong className="home__highlight-title">Herramientas</strong>
                <span className="home__highlight-description">
                  Para cada proyecto
                </span>
              </span>
            </Link>
            <Link
              className="home__highlight"
              to="/catalogo?categoria=Materiales%20de%20construcci%C3%B3n"
            >
              <span className="home__highlight-icon" aria-hidden="true">
                ▦
              </span>
              <span className="home__highlight-content">
                <strong className="home__highlight-title">Materiales</strong>
                <span className="home__highlight-description">
                  Construye tus ideas
                </span>
              </span>
            </Link>
            <Link
              className="home__highlight"
              to="/catalogo?categoria=Seguridad"
            >
              <span className="home__highlight-icon" aria-hidden="true">
                ◈
              </span>
              <span className="home__highlight-content">
                <strong className="home__highlight-title">Seguridad</strong>
                <span className="home__highlight-description">
                  Equipa tu trabajo
                </span>
              </span>
            </Link>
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
              Encuentra lo que necesitas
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
          <p className="home-featured__status">
            Cargando productos destacados...
          </p>
        )}

        {!isFeaturedLoading && featuredError && (
          <p className="home-featured__status">{featuredError}</p>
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
                />
              ))}
            </div>
          )}
      </section>
    </div>
  );
};

export default Home;
