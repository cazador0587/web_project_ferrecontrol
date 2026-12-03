import { useContext, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { Mail, LockKeyhole, Eye, EyeOff } from "lucide-react";

const Login = ({ isModal = false, onSuccess, onSwitchToRegister }) => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const passwordRef = useRef(null);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setIsSubmitting(true);

    try {
      const data = await login(formData);

      onSuccess?.();

      if (data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(err.message);

      setFormData((previousData) => ({
        ...previousData,
        password: "",
      }));

      setShowPassword(false);
      passwordRef.current?.focus();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={`auth${isModal ? " auth--modal" : ""}`}>
      <div className={`auth__card${isModal ? " auth__card--modal" : ""}`}>
        {!isModal && (
          <div className="auth__header">
            <h1 className="auth__title">Iniciar sesión</h1>
            <p className="auth__description">
              Accede a tu cuenta para gestionar tus compras y pedidos.
            </p>
          </div>
        )}

        <form className="auth__form" onSubmit={handleSubmit}>
          <div className="auth__field">
            <label className="auth__label" htmlFor="email">
              Correo electrónico
            </label>
            <div className="auth__input-wrapper">
              <Mail className="auth__input-icon" size={18} aria-hidden="true" />
              <input
                className="auth__input auth__input--with-icon"
                id="email"
                name="email"
                type="email"
                placeholder="ejemplo@correo.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="auth__field">
            <label className="auth__label" htmlFor="password">
              Contraseña
            </label>

            <div className="auth__input-wrapper">
              <LockKeyhole
                className="auth__input-icon"
                size={18}
                aria-hidden="true"
              />

              <input
                ref={passwordRef}
                className="auth__input auth__input--with-icon auth__input--with-action"
                id="password"
                name="password"
                placeholder="Ingresa tu contraseña"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />

              <button
                className="auth__password-toggle"
                type="button"
                onClick={() => setShowPassword((previous) => !previous)}
                aria-label={
                  showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
                aria-pressed={showPassword}
                aria-controls="password"
              >
                {showPassword ? (
                  <EyeOff size={18} aria-hidden="true" />
                ) : (
                  <Eye size={18} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="auth__error" role="alert">
              {error}
            </p>
          )}

          <button
            className="auth__button"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Iniciando sesión..." : "Iniciar sesión"}
          </button>
        </form>
        <p className="auth__switch">
          ¿No tienes una cuenta?{" "}
          {isModal ? (
            <button
              className="auth__link"
              type="button"
              onClick={onSwitchToRegister}
            >
              Crear cuenta
            </button>
          ) : (
            <Link className="auth__link" to="/registro">
              Crear cuenta
            </Link>
          )}
        </p>
      </div>
    </section>
  );
};

export default Login;
