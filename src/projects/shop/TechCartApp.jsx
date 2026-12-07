import { useState, useEffect } from "react";
import { PRODUCTS } from "../../data/products";
import { loadFromStorage, saveToStorage } from "../../utils/storage";
import ProductList from "./ProductList";
import CartPanel from "./CartPanel";
import ProductDetailModal from "./ProductDetailModal";
import CompareModal from "./CompareModal";
import Modal from "../../components/Modal";
import "./shop.css";

// Application Two — TechCart (Interactive Electronics Shopping Simulation)
// Evolved directly from week6-productList, week10-productList, and week11-localStorage.

const CATEGORIES = [
  "All",
  "Computers",
  "Mobile",
  "Peripherals",
  "Displays",
  "Audio",
  "Accessories",
];

const MAX_CATALOG_PRICE = 1200000;

function TechCartApp({ notify }) {
  // Filter & sort state
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(MAX_CATALOG_PRICE);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  // Persistent cart & favorites (week10-productList + week11-localStorage)
  const [cart, setCart] = useState(() => loadFromStorage("techcart_cart", []));
  const [favoriteIds, setFavoriteIds] = useState(() =>
    loadFromStorage("techcart_favorites", [])
  );
  const [appliedCoupon, setAppliedCoupon] = useState(() =>
    loadFromStorage("techcart_coupon", null)
  );

  // Interactive modals
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [compareIds, setCompareIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    saveToStorage("techcart_cart", cart);
  }, [cart]);

  useEffect(() => {
    saveToStorage("techcart_favorites", favoriteIds);
  }, [favoriteIds]);

  useEffect(() => {
    saveToStorage("techcart_coupon", appliedCoupon);
  }, [appliedCoupon]);

  // Cart manipulation using immutable find / map / filter (week10-productList pattern)
  function addToCart(product) {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      if (existingItem.quantity >= product.stock) {
        notify(`Stock limit (${product.stock}) reached for ${product.title}.`, {
          type: "warning",
        });
        return;
      }
      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }

    notify(`Added "${product.title}" to cart.`, { type: "success" });
  }

  function increaseQuantity(id) {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (item.quantity >= item.stock) return item;
        return { ...item, quantity: item.quantity + 1 };
      })
    );
  }

  function decreaseQuantity(id) {
    const target = cart.find((item) => item.id === id);
    if (!target) return;

    if (target.quantity <= 1) {
      setCart((prev) => prev.filter((item) => item.id !== id));
      notify(`Removed "${target.title}" from cart.`, { type: "info" });
    } else {
      setCart((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
      );
    }
  }

  function removeFromCart(id) {
    const target = cart.find((item) => item.id === id);
    setCart((prev) => prev.filter((item) => item.id !== id));
    if (target) {
      notify(`Removed "${target.title}" from cart.`, { type: "info" });
    }
  }

  function clearCart() {
    setCart([]);
    setAppliedCoupon(null);
    notify("Shopping cart cleared.", { type: "info" });
  }

  function toggleFavorite(product) {
    const exists = favoriteIds.includes(product.id);
    if (exists) {
      setFavoriteIds((prev) => prev.filter((id) => id !== product.id));
      notify(`Removed "${product.title}" from favorites.`, { type: "info" });
    } else {
      setFavoriteIds((prev) => [...prev, product.id]);
      notify(`Saved "${product.title}" to favorites.`, { type: "success" });
    }
  }

  function toggleCompare(product) {
    const exists = compareIds.includes(product.id);
    if (exists) {
      setCompareIds((prev) => prev.filter((id) => id !== product.id));
    } else {
      if (compareIds.length >= 3) {
        notify("You can compare up to 3 products at once.", { type: "warning" });
        return;
      }
      setCompareIds((prev) => [...prev, product.id]);
      notify(`Added "${product.title}" to comparison.`, { type: "info" });
    }
  }

  function handleApplyCoupon(code, couponObj) {
    if (!couponObj) {
      notify(`Coupon "${code}" is invalid. Try ULSAN10 or REACT15.`, {
        type: "error",
      });
      return;
    }
    setAppliedCoupon(couponObj);
    notify(`Applied ${couponObj.label}!`, { type: "success" });
  }

  function handleCheckout(summary) {
    const orderNumber = `RS-${String(Date.now()).slice(-6)}`;
    setReceipt({
      orderNumber,
      timestamp: new Date().toLocaleString(),
      ...summary,
    });
    setCart([]);
    setAppliedCoupon(null);
    notify(`Simulated receipt ${orderNumber} generated.`, { type: "success" });
  }

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setSortBy("featured");
    setMaxPrice(MAX_CATALOG_PRICE);
    setOnlyFavorites(false);
  }

  // Filter & sort products without mutating source array
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch =
      search.trim() === "" ||
      product.title.toLowerCase().includes(search.trim().toLowerCase()) ||
      product.category.toLowerCase().includes(search.trim().toLowerCase());
    const matchesCategory =
      category === "All" || product.category === category;
    const matchesPrice = product.price <= maxPrice;
    const matchesFav = !onlyFavorites || favoriteIds.includes(product.id);
    return matchesSearch && matchesCategory && matchesPrice && matchesFav;
  }).sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "rating-desc") return b.rating - a.rating;
    return a.id - b.id;
  });

  const comparedProducts = PRODUCTS.filter((p) => compareIds.includes(p.id));
  const selectedCartEntry = selectedProduct
    ? cart.find((item) => item.id === selectedProduct.id)
    : null;

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-violet">
            Application Two · week6-productList &amp; week10-productList
          </span>
          <h1>TechCart — Interactive Shopping</h1>
          <p>
            An educational electronics store reusing all six classroom product
            assets with Korean Won (₩) pricing, live search, price sorting,
            product comparison, coupons, and persistent <code>localStorage</code>{" "}
            cart state.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="shop-sim-notice">
          <span>
            <strong>Educational Shopping Simulation:</strong> No real payments,
            accounts, or external backend orders are processed. Try demo coupons{" "}
            <code className="mono">ULSAN10</code> or{" "}
            <code className="mono">REACT15</code> in the cart.
          </span>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button
              type="button"
              className={`btn btn-sm ${onlyFavorites ? "btn-primary" : "btn-secondary"}`}
              onClick={() => setOnlyFavorites((prev) => !prev)}
            >
              ♥ Favorites ({favoriteIds.length})
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={compareIds.length === 0}
              onClick={() => setCompareOpen(true)}
            >
              ⇄ Compare ({compareIds.length}/3)
            </button>
          </div>
        </div>

        {/* Store Filter Bar */}
        <div className="shop-controls" role="search" aria-label="Filter products">
          <label className="cine-field">
            <span>Search Electronics</span>
            <input
              type="text"
              className="input"
              placeholder="Search Laptop, Keyboard, Monitor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>

          <label className="cine-field">
            <span>Category</span>
            <select
              className="select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>

          <label className="cine-field">
            <span>Sort By</span>
            <select
              className="select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Highest Rated</option>
            </select>
          </label>

          <label className="cine-field">
            <span className="shop-range-row">
              <span>Max Price</span>
              <strong className="mono" style={{ color: "var(--accent-cyan)" }}>
                ₩{maxPrice.toLocaleString()}
              </strong>
            </span>
            <input
              type="range"
              className="shop-range"
              min={50000}
              max={MAX_CATALOG_PRICE}
              step={10000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </label>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={resetFilters}
          >
            Reset
          </button>
        </div>

        {/* Product Catalog + Persistent Cart Sidebar */}
        <div className="shop-layout">
          <section aria-label="Product Catalog">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "14px",
              }}
            >
              <h2 style={{ fontSize: "1.15rem" }}>
                Catalog ({filteredProducts.length} of {PRODUCTS.length})
              </h2>
              <span className="mono" style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                Currency: KRW (₩)
              </span>
            </div>

            <ProductList
              products={filteredProducts}
              cart={cart}
              favoriteIds={favoriteIds}
              compareIds={compareIds}
              onAddToCart={addToCart}
              onInspect={setSelectedProduct}
              onToggleFavorite={toggleFavorite}
              onToggleCompare={toggleCompare}
              onResetFilters={resetFilters}
            />
          </section>

          <CartPanel
            cart={cart}
            appliedCoupon={appliedCoupon}
            onIncreaseQty={increaseQuantity}
            onDecreaseQty={decreaseQuantity}
            onRemoveItem={removeFromCart}
            onClearCart={clearCart}
            onApplyCoupon={handleApplyCoupon}
            onRemoveCoupon={() => setAppliedCoupon(null)}
            onCheckout={handleCheckout}
          />
        </div>
      </div>

      <ProductDetailModal
        product={selectedProduct}
        cartQuantity={selectedCartEntry ? selectedCartEntry.quantity : 0}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      <CompareModal
        products={comparedProducts}
        isOpen={compareOpen}
        onClose={() => setCompareOpen(false)}
        onAddToCart={addToCart}
        onRemoveCompare={toggleCompare}
      />

      {/* Simulated Order Receipt Dialog */}
      <Modal
        isOpen={Boolean(receipt)}
        title="Simulated Order Receipt"
        subtitle="Educational Demo Only — No Real Payment Processed"
        onClose={() => setReceipt(null)}
      >
        {receipt && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="receipt-box">
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>ORDER REF:</span>
                <strong>{receipt.orderNumber}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>TIMESTAMP:</span>
                <span>{receipt.timestamp}</span>
              </div>
              <hr style={{ border: "none", borderTop: "1px dashed var(--border-strong)" }} />
              {receipt.items.map((item) => (
                <div
                  key={item.id}
                  style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}
                >
                  <span>
                    {item.title} × {item.quantity}
                  </span>
                  <span>₩{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <hr style={{ border: "none", borderTop: "1px dashed var(--border-strong)" }} />
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>SUBTOTAL ({receipt.totalItems} items)</span>
                <span>₩{receipt.subtotal.toLocaleString()}</span>
              </div>
              {receipt.discountAmount > 0 && (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    color: "var(--accent-emerald)",
                  }}
                >
                  <span>COUPON ({receipt.coupon.code})</span>
                  <span>−₩{receipt.discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "var(--accent-cyan)",
                }}
              >
                <span>TOTAL PAID (SIMULATED)</span>
                <span>₩{receipt.finalTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setReceipt(null)}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default TechCartApp;
