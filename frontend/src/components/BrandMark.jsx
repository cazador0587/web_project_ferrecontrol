/**
 * Marca de FerreControl (corrección v8, 2026-11-16).
 *
 * SVG inline propio: el logo que Fernando generó en Gemini —
 * un engrane con una llave inglesa en diagonal dentro, ámbar
 * sólido (#f59e0b) en ambos temas. Historial: casita (v3),
 * llave (v6), tuerca (v7); Fernando compartió su diseño de
 * Gemini (engrane + llave, dorado, con el texto "FerreControl"
 * y el lema "TU FERRETERÍA EN LÍNEA") y pidió usarlo.
 *
 * Construcción sin máscaras (para que se pueda verificar el
 * render): el disco con la llave recortada es un solo `path`
 * con fill-rule="evenodd" — disco r=16 y, como huecos, la boca
 * de la llave (círculo r=5.5 con la abertura en V) y el mango
 * (rectángulo girado 45°, coordenadas ya rotadas y escaladas
 * en el propio path); los 8 dientes son rectángulos aparte con
 * el mismo relleno. La llave recortada deja ver el fondo (azul
 * marino del header/footer) a través de ella, igual que en el
 * diseño original. El texto "FerreControl" sigue siendo texto
 * de la app (no se reproduce la tipografía del banner de
 * Gemini) y el lema no se incluye en el header para no
 * recargarlo; se puede añadir después si Fernando lo pide.
 *
 * Se mantiene SVG inline en vez de un archivo en public/images/:
 * no hay petición extra ni riesgo de 404 si la ruta base cambia
 * al desplegar en Vercel.
 *
 * `className` permite dimensionarlo por contexto
 * (public-layout__brand-logo-mark en el header,
 * footer__brand-mark en el footer).
 */
const BrandMark = ({ className = "" }) => (
  <svg
    className={["brand-mark", className].filter(Boolean).join(" ")}
    viewBox="0 0 48 48"
    role="img"
    aria-label="FerreControl"
  >
    {/* Disco del engrane con la llave recortada (evenodd) */}
    <path
      className="brand-mark__gear"
      fillRule="evenodd"
      d="M24 8 A16 16 0 1 0 24 40 A16 16 0 1 0 24 8 Z M28.28 14.22 A5.5 5.5 0 1 0 28.28 25.22 A5.5 5.5 0 1 0 28.28 14.22 Z M29.83 14.28 L33.72 18.17 L27.89 20.11 Z M23.81 21.47 L26.53 24.19 L17.58 33.14 L14.86 30.42 Z"
    />
    {/* 8 dientes del engrane */}
    <g className="brand-mark__gear">
      <rect x="20.5" y="4" width="7" height="7" />
      <rect x="20.5" y="4" width="7" height="7" transform="rotate(45 24 24)" />
      <rect x="20.5" y="4" width="7" height="7" transform="rotate(90 24 24)" />
      <rect x="20.5" y="4" width="7" height="7" transform="rotate(135 24 24)" />
      <rect x="20.5" y="4" width="7" height="7" transform="rotate(180 24 24)" />
      <rect x="20.5" y="4" width="7" height="7" transform="rotate(225 24 24)" />
      <rect x="20.5" y="4" width="7" height="7" transform="rotate(270 24 24)" />
      <rect x="20.5" y="4" width="7" height="7" transform="rotate(315 24 24)" />
    </g>
  </svg>
);

export default BrandMark;
