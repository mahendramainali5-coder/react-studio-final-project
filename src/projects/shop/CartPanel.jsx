import { useState } from "react";
import { COUPONS } from "../../data/products";

// CartPanel evolved from week10-productList/src/Comp/CartComponent.jsx
// Uses reduce() for total item count, subtotal, discount, and final total.

function CartPanel({
  cart,
  appliedCoupon,
  onIncreaseQty,
  onDecreaseQty,
  onRemoveItem,
  onClearCart,
  onApplyCoupon,
  onRemoveCoupon,
  onCheckout,
}) {
  const [couponInput, setCouponInput] = useState("");
  const [confirmClear, setConfirmClear] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discountAmount = appliedCoupon
    ? Math.round((subtotal * appliedCoupon.percent) / 100)
    : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  function handleCouponSubmit(event) {
    event.preventDefault();
    const cleaned = couponInput.trim().toUpperCase();
    if (!cleaned) return;
    const matched = COUPONS[cleaned];
    onApplyCoupon(cleaned, matched || null);
    if (matched) {
      setCouponInput("");
    }
  }

  return (
    <aside className="cart-panel" aria-label="Shopping Cart">
      <div className="cart-header">
        <div>
          <h2 style={{ fontSize: "1.2rem" }}>Shopping Cart</h2>
          <span className="mono" style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
            {totalItems} item{totalItems === 1 ? "" : "s"}
          </span>
        </div>

        {cart.length > 0 && !confirmClear && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setConfirmClear(true)}
          >
            Clear
          </button>
        )}
      </div>

      {confirmClear && (
        <div className="cart-confirm-box" role="alert">
          <p style={{ marginBottom: "10px", fontWeight: 600 }}>
            Remove all {totalItems} item{totalItems === 1 ? "" : "s"} from cart?
          </p>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => {
                onClearCart();
                setConfirmClear(false);
              }}
            >
              Yes, Clear Cart
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setConfirmClear(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {cart.length === 0 ? (
        <div className="empty-state" style={{ padding: "28px 16px" }}>
          <div style={{ fontSize: "2rem", marginBottom: "8px" }} aria-hidden="true">
            🛒
          </div>
          <h3>Your cart is empty</h3>
          <p style={{ marginBottom: 0 }}>
            Add electronics from the catalog to test live Korean Won (₩)
            subtotal and quantity calculations.
          </p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src={item.image}
                  alt={item.title}
                  className="cart-item-thumb"
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    style={{
                      fontWeight: 600,
                      fontSize: "0.88rem",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.title}
                  </p>
                  <p className="mono" style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                    ₩{item.price.toLocaleString()} × {item.quantity} ={" "}
                    <strong style={{ color: "var(--text-primary)" }}>
                      ₩{(item.price * item.quantity).toLocaleString()}
                    </strong>
                  </p>

                  <div className="cart-qty-controls">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => onDecreaseQty(item.id)}
                      aria-label={`Decrease quantity of ${item.title}`}
                    >
                      −
                    </button>
                    <span className="mono" style={{ minWidth: "22px", textAlign: "center", fontSize: "0.85rem" }}>
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="qty-btn"
                      disabled={item.quantity >= item.stock}
                      onClick={() => onIncreaseQty(item.id)}
                      aria-label={`Increase quantity of ${item.title}`}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ marginLeft: "auto", padding: "3px 8px", fontSize: "0.74rem" }}
                      onClick={() => onRemoveItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Discount Coupon Form */}
          <form onSubmit={handleCouponSubmit} className="cart-coupon-row">
            <input
              type="text"
              className="input"
              placeholder="Coupon (ULSAN10 / REACT15)"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              aria-label="Discount coupon code"
            />
            <button type="submit" className="btn btn-secondary btn-sm">
              Apply
            </button>
          </form>

          {appliedCoupon && (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: "0.8rem",
                padding: "8px 10px",
                borderRadius: "var(--radius-sm)",
                background: "var(--accent-emerald-soft)",
                color: "var(--accent-emerald)",
              }}
            >
              <span>
                Coupon <strong>{appliedCoupon.code}</strong> ({appliedCoupon.percent}% off)
              </span>
              <button
                type="button"
                className="toast-dismiss"
                onClick={onRemoveCoupon}
                aria-label="Remove coupon"
              >
                ✕
              </button>
            </div>
          )}

          {/* Accurate Price Breakdown */}
          <div className="cart-totals">
            <div className="cart-total-row">
              <span>Items ({totalItems})</span>
              <span className="mono">₩{subtotal.toLocaleString()}</span>
            </div>

            {discountAmount > 0 && (
              <div className="cart-total-row" style={{ color: "var(--accent-emerald)" }}>
                <span>Discount ({appliedCoupon.percent}%)</span>
                <span className="mono">−₩{discountAmount.toLocaleString()}</span>
              </div>
            )}

            <div className="cart-total-row grand">
              <span>Total</span>
              <span className="mono" style={{ color: "var(--accent-cyan)" }}>
                ₩{finalTotal.toLocaleString()}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            style={{ width: "100%" }}
            onClick={() =>
              onCheckout({
                items: cart,
                totalItems,
                subtotal,
                discountAmount,
                finalTotal,
                coupon: appliedCoupon,
              })
            }
          >
            Generate Simulated Receipt
          </button>

          <p style={{ fontSize: "0.74rem", color: "var(--text-muted)", textAlign: "center" }}>
            Educational simulation only — no payment or external order is processed.
          </p>
        </>
      )}
    </aside>
  );
}

export default CartPanel;
