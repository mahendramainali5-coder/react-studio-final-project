import Modal from "../../components/Modal";

function ProductDetailModal({ product, cartQuantity, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <Modal
      isOpen={Boolean(product)}
      title={product.title}
      subtitle={`${product.category} · ★ ${product.rating.toFixed(1)} · ${product.stock} in stock`}
      onClose={onClose}
    >
      <div className="movie-detail-layout">
        <div
          className="product-img-stage"
          style={{
            height: "240px",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <img src={product.image} alt={product.title} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
            <span className="mono" style={{ fontSize: "1.45rem", fontWeight: 700, color: "var(--accent-cyan)" }}>
              ₩{product.price.toLocaleString()}
            </span>
            <span className="badge badge-violet">{product.originalClassroomRef}</span>
          </div>

          <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem" }}>
            {product.summary}
          </p>

          <div>
            <h3 className="profile-section-title">Technical Specifications</h3>
            <table className="compare-table">
              <tbody>
                {Object.entries(product.specs).map(([key, val]) => (
                  <tr key={key}>
                    <th>{key}</th>
                    <td>{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ display: "flex", gap: "10px", marginTop: "6px" }}>
            <button
              type="button"
              className="btn btn-primary"
              disabled={cartQuantity >= product.stock}
              onClick={() => onAddToCart(product)}
            >
              {cartQuantity >= product.stock ? "Maximum Stock in Cart" : "Add to Cart"}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default ProductDetailModal;
