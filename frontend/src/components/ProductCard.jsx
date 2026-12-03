import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";

const formatPrice = (price) =>
  Number(price).toLocaleString("es-MX", {
    style: "currency",
    currency: "MXN",
  });

/**
 * Tarjeta de producto.
 *
 * Variante "featured" (home): muestra la etiqueta de categoría, un
 * corazón de favoritos (solo local, sin backend) y el botón
 * "Agregar al carrito" que usa el carrito del servidor; el enlace
 * al detalle se mantiene como "Ver producto".
 *
 * Variante por defecto (catálogo): sin cambios de comportamiento,
 * solo el enlace "Ver producto" como antes.
 */
const ProductCard = ({
  product,
  variant = "default",
  onAddToCart,
  isAdding = false,
  isAdded = false,
}) => {
  const [imageError, setImageError] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const isFeatured = variant === "featured";

  const hasImage = Boolean(product.image) && !imageError;
  const isOutOfStock = product.stock === 0;
  const categoryName =
    product.category?.name ??
    (typeof product.category === "string" ? product.category : "");

  const handleAddToCart = () => {
    if (typeof onAddToCart === "function") {
      onAddToCart(product);
    }
  };

  return (
    <article
      className={`product-card${isFeatured ? " product-card--featured" : ""}`}
    >
      <div className="product-card__media">
        {hasImage ? (
          <img
            className="product-card__image"
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="product-card__image-placeholder" aria-hidden="true">
            Sin imagen
          </div>
        )}

        {isFeatured && (
          <button
            className={`product-card__favorite${
              isFavorite ? " product-card__favorite--active" : ""
            }`}
            type="button"
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `Quitar ${product.name} de favoritos`
                : `Guardar ${product.name} en favoritos`
            }
            title={isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"}
            onClick={() => setIsFavorite((current) => !current)}
          >
            <Heart
              size={18}
              aria-hidden="true"
              fill={isFavorite ? "currentColor" : "none"}
            />
          </button>
        )}
      </div>

      <div className="product-card__content">
        <div className="product-card__info">
          {isFeatured && categoryName && (
            <p className="product-card__category">{categoryName}</p>
          )}

          <h2 className="product-card__title">{product.name}</h2>

          {!isFeatured && (
            <p className="product-card__sku">SKU: {product.sku}</p>
          )}
        </div>

        <div className="product-card__purchase">
          <p className="product-card__price">{formatPrice(product.price)}</p>

          <p
            className={`product-card__stock ${
              product.stock === 0
                ? "product-card__stock--out"
                : product.stock <= product.minStock
                  ? "product-card__stock--low"
                  : ""
            }`}
          >
            {product.stock === 0
              ? "Agotado"
              : product.stock <= product.minStock
                ? "Pocas unidades"
                : "En existencia"}
          </p>
        </div>
      </div>

      {isFeatured && typeof onAddToCart === "function" ? (
        <div className="product-card__actions">
          <button
            className="product-card__add-button"
            type="button"
            onClick={handleAddToCart}
            disabled={isAdding || isOutOfStock}
          >
            <ShoppingCart size={18} aria-hidden="true" />
            {isAdding
              ? "Agregando..."
              : isAdded
                ? "Agregado ✓"
                : "Agregar al carrito"}
          </button>

          <Link
            className="product-card__detail-link"
            to={`/productos/${product._id}`}
          >
            Ver producto →
          </Link>
        </div>
      ) : (
        <Link className="product-card__link" to={`/productos/${product._id}`}>
          Ver producto
        </Link>
      )}
    </article>
  );
};

export default ProductCard;
