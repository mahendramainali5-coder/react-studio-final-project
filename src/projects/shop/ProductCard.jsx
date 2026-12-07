import { useState } from "react";

// ProductCard evolved from week6-productList & week10-productList

function ProductCard({
  product,
  isFavorite,
  isCompared,
  cartQuantity,
  onAddToCart,
  onInspect,
  onToggleFavorite,
  onToggleCompare,
}) {
  const [imgError, setImgError] = useState(false);
  const lowStock = product.stock <= 6;
  const reachedStock = cartQuantity >= product.stock;

  return (
    <article className="product-card">
      <div className="product-img-stage">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div style={{ color: "#475569", fontSize: "0.85rem", textAlign: "center" }}>
            Image unavailable
          </div>
        )}

        <span className={`product-stock-badge ${lowStock ? "low" : ""}`}>
          {lowStock ? `Only ${product.stock} left` : `${product.stock} in stock`}
        </span>

        <button
          type="button"
          className={`product-fav-btn ${isFavorite ? "active" : ""}`}
          onClick={() => onToggleFavorite(product)}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          title={isFavorite ? "Remove favorite" : "Save favorite"}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="product-card-body">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className="product-category">{product.category}</span>
          <span className="mono" style={{ fontSize: "0.78rem", color: "var(--accent-amber)" }}>
            ★ {product.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">₩{product.price.toLocaleString()}</p>

        <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
          {product.summary}
        </p>

        <div className="product-card-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            style={{ flex: 1 }}
            disabled={reachedStock}
            onClick={() => onAddToCart(product)}
          >
            {reachedStock
              ? "Max Stock"
              : cartQuantity > 0
                ? `Add (${cartQuantity} in cart)`
                : "Add to Cart"}
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onInspect(product)}
            aria-label={`View details for ${product.title}`}
          >
            Specs
          </button>

          <button
            type="button"
            className={`btn btn-sm ${isCompared ? "btn-primary" : "btn-ghost"}`}
            onClick={() => onToggleCompare(product)}
            title="Compare product"
            aria-label={`Toggle comparison for ${product.title}`}
          >
            {isCompared ? "✓" : "⇄"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
