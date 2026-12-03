import { useContext, useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import Footer from "../components/Footer";
import LoginModal from "../components/LoginModal";
import { useTheme } from "../contexts/ThemeContext";
import { categories } from "../services/categories";
import { AuthContext } from "../contexts/AuthContext";

const PublicLayout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [headerSearch, setHeaderSearch] = useState("");
  const [hasTypedSearch, setHasTypedSearch] = useState(false);
  const [headerCategories, setHeaderCategories] = useState([]);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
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

  const closeMenu = () => {
    setIsMenuOpen(false);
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
            >
              <span className="public-layout__brand-logo" aria-hidden="true">
                {/* Aquí colocaremos el logotipo */}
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
                placeholder="Buscar productos..."
                aria-label="Buscar productos en FerreControl"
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
          {!isRegisterPage && (
            <nav
              id="public-navigation"
              className={`public-layout__nav${
                isMenuOpen ? " public-layout__nav--open" : ""
              }`}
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

              {!isAuthLoading && (
                <>
                  {!user ? (
                    <>
                      <button
                        className="public-layout__link public-layout__login-button"
                        type="button"
                        onClick={() => {
                          closeMenu();
                          setIsLoginModalOpen(true);
                        }}
                      >
                        Iniciar sesión
                      </button>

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
                    </>
                  ) : user.role === "admin" ? (
                    <NavLink
                      className={({ isActive }) =>
                        `public-layout__link${
                          isActive ? " public-layout__link--active" : ""
                        }`
                      }
                      to="/admin"
                      onClick={closeMenu}
                    >
                      Panel administrativo
                    </NavLink>
                  ) : (
                    <>
                      <NavLink
                        className={({ isActive }) =>
                          `public-layout__link${
                            isActive ? " public-layout__link--active" : ""
                          }`
                        }
                        to="/perfil"
                        onClick={closeMenu}
                      >
                        Mi perfil
                      </NavLink>

                      <NavLink
                        className={({ isActive }) =>
                          `public-layout__link${
                            isActive ? " public-layout__link--active" : ""
                          }`
                        }
                        to="/carrito"
                        onClick={closeMenu}
                      >
                        Carrito
                      </NavLink>
                    </>
                  )}
                </>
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
          {isRegisterPage && (
            <NavLink className="public-layout__register-back" to="/">
              Volver a la tienda →
            </NavLink>
          )}
          <div className="public-layout__actions">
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

        {!isRegisterPage && headerCategories.length > 0 && (
          <nav
            className="public-layout__categories"
            aria-label="Categorías de productos"
          >
            <div className="public-layout__categories-content">
              <NavLink className="public-layout__category-link" to="/catalogo">
                Todas las categorías
              </NavLink>

              {headerCategories.map((category) => (
                <NavLink
                  className="public-layout__category-link"
                  key={category._id}
                  to={`/catalogo?${new URLSearchParams({
                    categoria: category.name,
                  }).toString()}`}
                >
                  {category.name}
                </NavLink>
              ))}
            </div>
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
      <Footer text="FerreControl © Fernando Salvador" />
      {isLoginModalOpen && (
        <LoginModal isOpen={true} onClose={() => setIsLoginModalOpen(false)} />
      )}
    </div>
  );
};

export default PublicLayout;
