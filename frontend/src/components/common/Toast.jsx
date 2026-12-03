import { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";

const Toast = ({ message, onClose, duration = 5000 }) => {
  useEffect(() => {
    if (!message || typeof onClose !== "function") return;

    const timeoutId = window.setTimeout(onClose, duration);

    return () => window.clearTimeout(timeoutId);
  }, [message, onClose, duration]);

  if (!message) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <div className="toast__icon">
        <CheckCircle2 size={22} aria-hidden="true" />
      </div>

      <p className="toast__message">{message}</p>

      <button
        className="toast__close"
        type="button"
        onClick={onClose}
        aria-label="Cerrar notificación"
      >
        <X size={18} aria-hidden="true" />
      </button>
    </div>
  );
};

export default Toast;
