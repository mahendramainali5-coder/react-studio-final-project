import ProductCard from "./ProductCard";

// ProductList evolved directly from week6-productList & week10-productList

function ProductList({
  products,
  cart,
  favoriteIds,
  compareIds,
  onAddToCart,
  onInspect,
  onToggleFavorite,
  onToggleCompare,
  onResetFilters,
}) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <h3>No Products Match Your Filter</h3>
        <p>
          Try expanding your maximum price slider, switching categories, or
          clearing your search query.
        </p>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onResetFilters}
        >
          Reset Store Filters
        </button>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => {
        const cartEntry = cart.find((item) => item.id === product.id);
        return (
          <ProductCard
            key={product.id}
            product={product}
            cartQuantity={cartEntry ? cartEntry.quantity : 0}
            isFavorite={favoriteIds.includes(product.id)}
            isCompared={compareIds.includes(product.id)}
            onAddToCart={onAddToCart}
            onInspect={onInspect}
            onToggleFavorite={onToggleFavorite}
            onToggleCompare={onToggleCompare}
          />
        );
      })}
    </div>
  );
}

export default ProductList;
