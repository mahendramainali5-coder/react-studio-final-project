import Modal from "../../components/Modal";

function CompareModal({ products, isOpen, onClose, onAddToCart, onRemoveCompare }) {
  return (
    <Modal
      isOpen={isOpen}
      title="Product Comparison"
      subtitle={`Comparing ${products.length} selected item${products.length === 1 ? "" : "s"}`}
      onClose={onClose}
    >
      {products.length === 0 ? (
        <p style={{ color: "var(--text-muted)" }}>
          Select up to 3 products using the ⇄ button to compare prices and specs.
        </p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="compare-table">
            <thead>
              <tr>
                <th>Attribute</th>
                {products.map((p) => (
                  <th key={p.id} style={{ color: "var(--text-primary)" }}>
                    {p.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Category</th>
                {products.map((p) => (
                  <td key={p.id}>{p.category}</td>
                ))}
              </tr>
              <tr>
                <th>Price (KRW)</th>
                {products.map((p) => (
                  <td key={p.id} className="mono" style={{ fontWeight: 700, color: "var(--accent-cyan)" }}>
                    ₩{p.price.toLocaleString()}
                  </td>
                ))}
              </tr>
              <tr>
                <th>Rating</th>
                {products.map((p) => (
                  <td key={p.id}>★ {p.rating.toFixed(1)}</td>
                ))}
              </tr>
              <tr>
                <th>Stock</th>
                {products.map((p) => (
                  <td key={p.id}>{p.stock} units</td>
                ))}
              </tr>
              <tr>
                <th>Key Specs</th>
                {products.map((p) => (
                  <td key={p.id} style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    {Object.entries(p.specs)
                      .map(([k, v]) => `${k}: ${v}`)
                      .join(" · ")}
                  </td>
                ))}
              </tr>
              <tr>
                <th>Actions</th>
                {products.map((p) => (
                  <td key={p.id}>
                    <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => onAddToCart(p)}
                      >
                        Add
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => onRemoveCompare(p)}
                      >
                        Remove
                      </button>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </Modal>
  );
}

export default CompareModal;
