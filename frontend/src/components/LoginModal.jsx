import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Login from "../pages/Login";
import { LockKeyhole, Wrench, Package, ShieldCheck } from "lucide-react";

const LoginModal = ({ isOpen, onClose }) => {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;

    const firstInput = dialogRef.current?.querySelector(
      ".login-modal__content input",
    );

    firstInput?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const handleClose = () => {
    onClose();
  };

  const handleGoToRegister = () => {
    onClose();
    navigate("/registro");
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement;

    //closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }

      if (event.key === "Tab") {
        const focusableElements = dialogRef.current?.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );

        if (!focusableElements?.length) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="login-modal">
      <div
        className="login-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-modal-title"
        ref={dialogRef}
      >
        <div className="login-modal__brand">
          <div className="login-modal__brand-header">
            <span className="login-modal__brand-name">FerreControl</span>
            <p className="login-modal__brand-subtitle">
              Tu ferretería en línea
            </p>
          </div>

          <div className="login-modal__brand-message">
            <h3 className="login-modal__brand-title">
              Todo para construir, reparar y crear
            </h3>

            <p className="login-modal__brand-description">
              Encuentra herramientas, materiales y accesorios para llevar tus
              proyectos de principio a fin.
            </p>

            <div
              className="login-modal__features"
              aria-label="Áreas de FerreControl"
            >
              <div className="login-modal__feature">
                <Wrench
                  className="login-modal__feature-icon"
                  size={22}
                  aria-hidden="true"
                />
                <span className="login-modal__feature-label">Herramientas</span>
              </div>

              <div className="login-modal__feature">
                <Package
                  className="login-modal__feature-icon"
                  size={22}
                  aria-hidden="true"
                />
                <span className="login-modal__feature-label">Materiales</span>
              </div>

              <div className="login-modal__feature">
                <ShieldCheck
                  className="login-modal__feature-icon"
                  size={22}
                  aria-hidden="true"
                />
                <span className="login-modal__feature-label">Seguridad</span>
              </div>
            </div>
          </div>
        </div>

        <div className="login-modal__form-panel">
          <div className="login-modal__header">
            <div className="login-modal__heading">
              <div className="login-modal__icon" aria-hidden="true">
                <LockKeyhole size={28} strokeWidth={2} />
              </div>

              <h2 className="login-modal__title" id="login-modal-title">
                Iniciar sesión
              </h2>
            </div>

            <button
              className="login-modal__close"
              type="button"
              onClick={handleClose}
              aria-label="Cerrar inicio de sesión"
              ref={closeButtonRef}
            >
              ×
            </button>
          </div>

          <p className="login-modal__description">
            Accede a tu cuenta para gestionar tus compras y pedidos.
          </p>

          <div className="login-modal__content">
            <Login
              isModal
              onSuccess={handleClose}
              onClose={handleClose}
              onSwitchToRegister={handleGoToRegister}
            />
          </div>

          {/*<div className="login-modal__footer">
            <button
              className="login-modal__cancel"
              type="button"
              onClick={handleClose}
            >
              Cancelar
            </button>
          </div>*/}
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
