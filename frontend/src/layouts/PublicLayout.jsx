import { useContext, useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import { ChevronDown, ShoppingCart, User } from "lucide-react";
import BrandMark from "../components/BrandMark";
import Footer from "../components/Footer";
import LoginModal from "../components/LoginModal";
import { useTheme } from "../contexts/ThemeContext";
import { categories } from "../services/categories";
import { cart } from "../services/cart";
import { AuthContext } from "../contexts/AuthContext";

/**
 * Desplegable del menú principal (Categorías).
 * Las opciones usan las categorías que ya carga el header; no se
 * inventa ninguna categoría nueva.
 */
const HeaderDropdown = ({ label, items, isOpen, onToggle, onClose }) => (
  <div className="public-layout__dropdown">
    <button
      className="public-layout__dropdown-toggle"
      type="button"
      aria-haspopup="true"
      aria-expanded={isOpen}
      onClick={onToggle}
    >
      {label}
      <ChevronDown
        className="public-layout__dropdown-chevron"
        size={16}
        aria-hidden="true"
      />
    </button>

    {isOpen && (
      <>
        <button
          className="public-layout__dropdown-backdrop"
          type="button"
          aria-hidden="true"
          tabIndex={-1}
          onClick={onClose}
        />
        <ul className="public-layout__dropdown-menu">
          {items.map((item) => (
            <li key={item.to} className="public-layout__dropdown-item">
              <NavLink
                className="public-layout__dropdown-link"
                to={item.to}
                onClick={onClose}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </>
    )}
  </div>
);

const PublicLayout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [headerSearch, setHeaderSearch] = useState("");
  const [hasTypedSearch, setHasTypedSearch] = useState(false);
  const [headerCategories, setHeaderCategories] = useState([]);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  const isRegisterPage = location.pathname === "/registro";
  const { theme, toggleTheme } = useTheme();
  const { user, isLoading: isAuthLoading, logout } = useContext(AuthContext);

  useEffect(() => {
    let isActive = true;

    const loadHeaderCategories = async () => {
      try {
        const response = await categories.getAll();

        if (isActive) {
          setHeaderCategories(
            Array.isArray(response.categories) ? response.categories : [],
          );
        }
      } catch (error) {
        if (isActive) {
          console.error(
            "No se pudieron cargar las categorías del Header:",
            error,
          );
        }
      }
    };

    loadHeaderCategories();

    return () => {
      isActive = false;
    };
  }, []);

  /**
   * Contador del carrito (solo con sesión: el carrito es del servidor
   * y exige usuario). Se actualiza al cambiar de usuario o de página
   * y cuando el home avisa con "ferrecontrol:cart-updated" tras
   * agregar un producto. Si la consulta falla, el contador queda en 0
   * en silencio: nunca debe romper el header.
   */
  useEffect(() => {
    if (!user) {
      return;
    }

    let isActive = true;

    const loadCartCount = async () => {
      try {
        const data = await cart.get();
        const items = data.cart?.items ?? [];

        if (isActive) {
          setCartCount(
            items.reduce((total, item) => total + (item.quantity ?? 0), 0),
          );
        }
      } catch {
        if (isActive) {
          setCartCount(0);
        }
      }
    };

    loadCartCount();

    const handleCartUpdated = () => {
      loadCartCount();
    };

    window.addEventListener("ferrecontrol:cart-updated", handleCartUpdated);

    return () => {
      isActive = false;
      window.removeEventListener(
        "ferrecontrol:cart-updated",
        handleCartUpdated,
      );
    };
  }, [user, location.pathname]);

  useEffect(() => {
    if (!openDropdown && !isMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openDropdown, isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (name) => {
    setOpenDropdown((current) => (current === name ? null : name));
  };

  const handleHeaderSearch = (event) => {
    event.preventDefault();
    setHasTypedSearch(false);

    const searchValue = headerSearch.trim();

    if (!searchValue) {
      navigate("/catalogo");
      return;
    }

    const params = new URLSearchParams({
      buscar: searchValue,
    });

    navigate(`/catalogo?${params.toString()}`);
    closeMenu();
  };

  useEffect(() => {
    if (!hasTypedSearch) return;

    const timeoutId = setTimeout(() => {
      const searchValue = headerSearch.trim();

      if (!searchValue) {
        if (location.pathname === "/catalogo" && location.search) {
          navigate("/catalogo", { replace: true });
        }

        return;
      }

      const params = new URLSearchParams({
        buscar: searchValue,
      });

      const targetUrl = `/catalogo?${params.toString()}`;
      const currentUrl = `${location.pathname}${location.search}`;

      if (currentUrl !== targetUrl) {
        navigate(targetUrl, { replace: true });
      }
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [
    headerSearch,
    hasTypedSearch,
    navigate,
    location.pathname,
    location.search,
  ]);

  const handleLogout = () => {
    logout();
    closeMenu();
    setHeaderSearch("");
    navigate("/", { replace: true });
  };

  const openLogin = () => {
    closeMenu();
    setIsLoginModalOpen(true);
  };

  const categoryItems = headerCategories.map((category) => ({
    label: category.name,
    to: `/catalogo?${new URLSearchParams({
      categoria: category.name,
    }).toString()}`,
  }));

  // Corrección v9: "Catálogo" ya no es un desplegable. Antes
  // listaba "Todas las categorías" + las mismas 8 categorías
  // que "Categorías", así que los dos menús mostraban la misma
  // información. Ahora Catálogo es un enlace directo a todo el
  // catálogo y solo Categorías despliega las 8 categorías.
  const categoriesDropdownItems = categoryItems;

  const accountTarget = user?.role === "admin" ? "/admin" : "/perfil";

  // Sin sesión el contador no se muestra: se deriva en render para no
  // tener que resetearlo con un setState dentro de un efecto.
  const displayedCartCount = user ? cartCount : 0;

  return (
    <div
      className={`public-layout${
        isRegisterPage ? " public-layout--register" : ""
      }`}
    >
      <header className="public-layout__header">
        <div className="public-layout__header-content">
          <div className="public-layout__brand">
            <NavLink
              className="public-layout__brand-link"
              to="/"
              aria-label="FerreControl, ir al inicio"
              onClick={closeMenu}
            >
              <span className="public-layout__brand-logo" aria-hidden="true">
                <BrandMark className="public-layout__brand-logo-mark" />
              </span>
              <span className="public-layout__brand-text">
                <span className="public-layout__title">FerreControl</span>
                <span className="public-layout__subtitle">
                  TU FERRETERÍA EN LÍNEA
                </span>
              </span>
            </NavLink>
          </div>
          {!isRegisterPage && (
            <form
              className="public-layout__search"
              role="search"
              onSubmit={handleHeaderSearch}
            >
              <input
                className="public-layout__search-input"
                type="search"
                name="buscar"
                placeholder="Buscar productos, categorías o marcas..."
                aria-label="Buscar productos, categorías o marcas en FerreControl"
                value={headerSearch}
                onChange={(event) => {
                  setHeaderSearch(event.target.value);
                  setHasTypedSearch(true);
                }}
              />

              <button
                className="public-layout__search-button"
                type="submit"
                aria-label="Buscar productos"
                title="Buscar productos"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </button>
            </form>
          )}
          {isRegisterPage && (
            <NavLink className="public-layout__register-back" to="/">
              Volver a la tienda →
            </NavLink>
          )}
          <div className="public-layout__actions">
            {!isRegisterPage && !isAuthLoading && (
              <>
                {user ? (
                  <NavLink
                    className="public-layout__header-action"
                    to={accountTarget}
                    aria-label="Mi cuenta"
                  >
                    <User size={20} aria-hidden="true" />
                    <span className="public-layout__header-action-label">
                      Cuenta
                    </span>
                  </NavLink>
                ) : (
                  <button
                    className="public-layout__header-action"
                    type="button"
                    onClick={openLogin}
                  >
                    <User size={20} aria-hidden="true" />
                    <span className="public-layout__header-action-label">
                      Cuenta
                    </span>
                  </button>
                )}

                {user ? (
                  <NavLink
                    className="public-layout__header-action public-layout__cart-action"
                    to="/carrito"
                    aria-label={`Carrito, ${displayedCartCount} producto${displayedCartCount === 1 ? "" : "s"}`}
                  >
                    <ShoppingCart size={20} aria-hidden="true" />
                    <span className="public-layout__header-action-label">
                      Carrito
                    </span>
                    {displayedCartCount > 0 && (
                      <span
                        className="public-layout__cart-count"
                        aria-hidden="true"
                      >
                        {displayedCartCount}
                      </span>
                    )}
                  </NavLink>
                ) : (
                  <button
                    className="public-layout__header-action public-layout__cart-action"
                    type="button"
                    onClick={openLogin}
                    aria-label="Carrito, inicia sesión para verlo"
                  >
                    <ShoppingCart size={20} aria-hidden="true" />
                    <span className="public-layout__header-action-label">
                      Carrito
                    </span>
                  </button>
                )}
              </>
            )}
            <button
              className="public-layout__theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "light" ? "Activar modo oscuro" : "Activar modo claro"
              }
              title={
                theme === "light"
                  ? "Cambiar a modo oscuro"
                  : "Cambiar a modo claro"
              }
            >
              <span aria-hidden="true">{theme === "light" ? "🌙" : "☀️"}</span>
            </button>
            {!isRegisterPage && (
              <button
                className={`public-layout__menu-button${
                  isMenuOpen ? " public-layout__menu-button--open" : ""
                }`}
                type="button"
                aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={isMenuOpen}
                aria-controls="public-navigation"
                onClick={() => setIsMenuOpen((current) => !current)}
              >
                <span className="public-layout__menu-line"></span>
                <span className="public-layout__menu-line"></span>
                <span className="public-layout__menu-line"></span>
              </button>
            )}
          </div>
        </div>

        {!isRegisterPage && (
          <nav
            key={location.pathname}
            id="public-navigation"
            className={`public-layout__nav${
              isMenuOpen ? " public-layout__nav--open" : ""
            }`}
            aria-label="Navegación principal"
          >
            <NavLink
              className={({ isActive }) =>
                `public-layout__link${
                  isActive ? " public-layout__link--active" : ""
                }`
              }
              to="/"
              end
              onClick={closeMenu}
            >
              Inicio
            </NavLink>

            <NavLink
              className={({ isActive }) =>
                `public-layout__link${
                  isActive ? " public-layout__link--active" : ""
                }`
              }
              to="/catalogo"
              onClick={closeMenu}
            >
              Catálogo
            </NavLink>

            <HeaderDropdown
              label="Categorías"
              items={categoriesDropdownItems}
              isOpen={openDropdown === "categorias"}
              onToggle={() => toggleDropdown("categorias")}
              onClose={() => setOpenDropdown(null)}
            />

            <NavLink
              className={({ isActive }) =>
                `public-layout__link${
                  isActive ? " public-layout__link--active" : ""
                }`
              }
              to="/sobre-nosotros"
              onClick={closeMenu}
            >
              Sobre nosotros
            </NavLink>

            <NavLink
              className={({ isActive }) =>
                `public-layout__link${
                  isActive ? " public-layout__link--active" : ""
                }`
              }
              to="/contacto"
              onClick={closeMenu}
            >
              Contacto
            </NavLink>

            {!isAuthLoading && !user && (
              <NavLink
                className={({ isActive }) =>
                  `public-layout__link${
                    isActive ? " public-layout__link--active" : ""
                  }`
                }
                to="/registro"
                onClick={closeMenu}
              >
                Registrarse
              </NavLink>
            )}

            {!isAuthLoading && user && (
              <button
                className="public-layout__logout"
                type="button"
                onClick={handleLogout}
              >
                Cerrar sesión
              </button>
            )}
          </nav>
        )}
      </header>

      <main className="public-layout__main">
        <Outlet
          context={{
            openLoginModal: () => setIsLoginModalOpen(true),
          }}
        />
      </main>
      <Footer />
      {isLoginModalOpen && (
        <LoginModal isOpen={true} onClose={() => setIsLoginModalOpen(false)} />
      )}
    </div>
  );
};

export default PublicLayout;
