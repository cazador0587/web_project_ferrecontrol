import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../services/auth";
import {
  UserRound,
  UsersRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  UserRoundPlus,
  //Wrench,
  Package,
  //ShieldCheck,
  ShoppingCart,
  Truck,
} from "lucide-react";

const Register = () => {
  const navigate = useNavigate();
  const passwordRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    lastname: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);

  const passwordLength = formData.password.length;
  const passwordBytes = new TextEncoder().encode(formData.password).length;
  const hasMinimumLength = passwordLength >= 12;
  const hasValidByteLength = passwordBytes <= 72;
  const isPasswordValid = hasMinimumLength && hasValidByteLength;
  const normalizedEmail = formData.email.trim().toLowerCase();

  const emailRegex =
    /^[^\s@.]+(?:\.[^\s@.]+)*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/;

  const isEmailValid =
    normalizedEmail.length <= 254 && emailRegex.test(normalizedEmail);

  const showEmailError = emailTouched && !isEmailValid;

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

    if (!isEmailValid) {
      setEmailTouched(true);
      setError("Revisa el correo electrónico antes de continuar.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      await auth.register(formData);

      navigate("/", {
        replace: true,
        state: {
          registrationSuccess: true,
        },
      });
    } catch (err) {
      setError(
        err.message || "No se pudo crear la cuenta. Inténtalo de nuevo.",
      );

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
    <section className="auth auth--register">
      <div className="auth__register-layout">
        <aside className="auth__register-brand">
          <div className="auth__register-brand-header">
            <h2 className="auth__register-brand-name">
              <span className="auth__register-brand-name-primary">Ferre</span>
              <span className="auth__register-brand-name-accent">Control</span>
            </h2>
            <p className="auth__register-brand-subtitle">
              Tu ferretería en línea
            </p>
          </div>
          <div
            className="auth__register-benefits"
            aria-label="Beneficios de FerreControl"
          >
            <div className="auth__register-benefit">
              <ShoppingCart size={24} aria-hidden="true" />

              <div className="auth__register-benefit-content">
                <h3>Todo para tus proyectos</h3>
                <p>Herramientas, materiales y accesorios en un solo lugar.</p>
              </div>
            </div>

            <div className="auth__register-benefit">
              <Truck size={24} aria-hidden="true" />

              <div className="auth__register-benefit-content">
                <h3>Compras seguras</h3>
                <p>Realiza tus pedidos con confianza.</p>
              </div>
            </div>

            <div className="auth__register-benefit">
              <Package size={24} aria-hidden="true" />

              <div className="auth__register-benefit-content">
                <h3>A tu alcance</h3>
                <p>Desde pequeños arreglos hasta grandes proyectos.</p>
              </div>
            </div>
          </div>

          <div className="auth__register-brand-content">
            <h3 className="auth__register-brand-title">
              Construye tus próximos proyectos
            </h3>

            <p className="auth__register-brand-description">
              Crea tu cuenta y descubre herramientas, materiales y accesorios
              para llevar tus proyectos de principio a fin.
            </p>
          </div>
        </aside>
        <div className="auth__card auth__card--register">
          <div className="auth__header auth__header--register">
            <div className="auth__register-icon">
              <UserRoundPlus size={30} aria-hidden="true" />
            </div>
            <h1 className="auth__title">Crear Cuenta</h1>
            <p className="auth__description">
              Regístrate para realizar compras y consultar tus pedidos.
            </p>
          </div>

          <form className="auth__form" onSubmit={handleSubmit}>
            <div className="auth__field">
              <label className="auth__label" htmlFor="name">
                Nombre
              </label>

              <div className="auth__input-wrapper">
                <UserRound
                  className="auth__input-icon"
                  size={18}
                  aria-hidden="true"
                />

                <input
                  className="auth__input auth__input--with-icon"
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Escribe tu Nombre"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="given-name"
                  required
                />
              </div>
            </div>

            <div className="auth__field">
              <label className="auth__label" htmlFor="lastname">
                Apellidos
              </label>

              <div className="auth__input-wrapper">
                <UsersRound
                  className="auth__input-icon"
                  size={18}
                  aria-hidden="true"
                />

                <input
                  className="auth__input auth__input--with-icon"
                  id="lastname"
                  name="lastname"
                  placeholder="Escribe tus apellidos"
                  type="text"
                  value={formData.lastname}
                  onChange={handleChange}
                  autoComplete="family-name"
                  required
                />
              </div>
            </div>

            <div className="auth__field">
              <label className="auth__label" htmlFor="email">
                Correo electrónico
              </label>

              <div className="auth__input-wrapper">
                <Mail
                  className="auth__input-icon"
                  size={18}
                  aria-hidden="true"
                />

                <input
                  className="auth__input auth__input--with-icon"
                  id="email"
                  name="email"
                  type="email"
                  placeholder="ejemplo@correo.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  maxLength={254}
                  aria-invalid={showEmailError}
                  aria-describedby={
                    showEmailError ? "register-email-error" : undefined
                  }
                  onBlur={() => setEmailTouched(true)}
                  required
                />
              </div>
              {showEmailError && (
                <p className="auth__field-error" id="register-email-error">
                  Ingresa un correo electrónico válido.
                </p>
              )}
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
                  autoComplete="new-password"
                  minLength={12}
                  aria-describedby="register-password-help"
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
              <div className="auth__password-help" id="register-password-help">
                <p className="auth__password-help-title">
                  Tu contraseña debe cumplir lo siguiente:
                </p>

                <p
                  className={`auth__password-rule${
                    hasMinimumLength ? " auth__password-rule--valid" : ""
                  }`}
                >
                  {hasMinimumLength ? "✓" : "○"} Mínimo 12 caracteres
                </p>

                {!hasValidByteLength && (
                  <p className="auth__password-error" role="alert">
                    La contraseña es demasiado larga. Prueba con una más corta.
                  </p>
                )}

                <p className="auth__password-help-description">
                  Puedes combinar letras, números y símbolos. También se
                  permiten espacios.
                </p>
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
              disabled={isSubmitting || !isPasswordValid || !isEmailValid}
            >
              {isSubmitting ? "Creando cuenta..." : "Registrarme"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Register;
