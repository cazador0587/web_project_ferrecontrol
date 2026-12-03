import { useContext } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import Footer from "../components/Footer";
import { removeToken } from "../utils/token";

const AdminLayout = () => {
  const { user } = useContext(AuthContext);
  //const navigate = useNavigate();

  const handleLogout = () => {
    removeToken();
    window.location.replace("/");
  };

  return (
    <div className="admin-layout">
      <header className="admin-layout__header">
        <div className="admin-layout__header-content">
          <div className="admin-layout__top">
            <div className="admin-layout__brand">
              <h1 className="admin-layout__title">FerreControl</h1>
              <p className="admin-layout__subtitle">Panel administrativo</p>
            </div>

            <div className="admin-layout__account">
              <p className="admin-layout__user">
                {user?.name} {user?.lastname}
              </p>

              <button
                className="admin-layout__logout"
                type="button"
                onClick={handleLogout}
              >
                Cerrar sesión
              </button>
            </div>
          </div>

          <nav className="admin-layout__nav">
            <NavLink
              className={({ isActive }) =>
                `admin-layout__link${isActive ? " admin-layout__link--active" : ""}`
              }
              to="/admin"
              end
            >
              Dashboard
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `admin-layout__link${isActive ? " admin-layout__link--active" : ""}`
              }
              to="/admin/productos"
              end
            >
              Productos
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `admin-layout__link${isActive ? " admin-layout__link--active" : ""}`
              }
              to="/admin/productos/nuevo"
              end
            >
              Crear Producto
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `admin-layout__link${isActive ? " admin-layout__link--active" : ""}`
              }
              to="/admin/pedidos"
              end
            >
              Pedidos
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `admin-layout__link${isActive ? " admin-layout__link--active" : ""}`
              }
              to="/admin/usuarios"
              end
            >
              Usuarios
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `admin-layout__link${isActive ? " admin-layout__link--active" : ""}`
              }
              to="/admin/categorias"
              end
            >
              Categorías
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="admin-layout__main">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default AdminLayout;
