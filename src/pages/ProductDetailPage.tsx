import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "../api/productApi";
import { useCart } from "../context/CartContext";
import "../styles/ProductDetail.css";

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [size, setSize] = useState<string>("M");
  const [color, setColor] = useState<string>("Black");
  const [quantity, setQuantity] = useState<number>(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    if (id) {
      setLoading(true);
      setError(null);
      getProductById(Number(id))
        .then(setProduct)
        .catch((err) => {
          setError("Failed to load product");
          console.error(err);
        })
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart({
        id: product.id,
        name: product.title,
        price: product.price,
        quantity,
        thumbnail: product.thumbnail || product.images?.[0] || "",
        size,
        color,
      });
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  if (loading) return <div className="loading-state"><div className="spinner"></div>Loading...</div>;
  if (error) return (
    <div className="error-state">
      <p>{error}</p>
      <button onClick={() => window.location.reload()}>Retry</button>
    </div>
  );
  if (!product) return <div className="error-state"><p>Product not found</p></div>;

  return (
    <div className="product-detail-container">
      <div className="product-detail-grid">
        <div className="product-image-section">
          <img
            src={product.thumbnail || product.images?.[0]}
            alt={product.title}
            className="product-image"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "https://via.placeholder.com/400?text=Product+Image";
            }}
          />
        </div>

        <div className="product-info-section">
          <h1 className="product-title">{product.title}</h1>
          <p className="product-description">{product.description}</p>
          
          <div className="product-rating">
            <span className="rating-stars">★★★★☆</span>
            <span className="rating-text">{product.rating ? `${product.rating}/5` : "Not rated"}</span>
          </div>

          <h2 className="product-price">${product.price.toFixed(2)}</h2>

          <div className="product-options">
            <div className="option-group">
              <label htmlFor="size">Size:</label>
              <select
                id="size"
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="select-input"
              >
                <option>XS</option>
                <option>S</option>
                <option>M</option>
                <option>L</option>
                <option>XL</option>
                <option>XXL</option>
              </select>
            </div>

            <div className="option-group">
              <label htmlFor="color">Color:</label>
              <select
                id="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="select-input"
              >
                <option>Black</option>
                <option>White</option>
                <option>Gray</option>
                <option>Red</option>
                <option>Blue</option>
                <option>Navy</option>
                <option>Beige</option>
              </select>
            </div>

            <div className="option-group">
              <label htmlFor="quantity">Quantity:</label>
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="qty-btn">−</button>
                <input type="number" id="quantity" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} className="qty-input" />
                <button onClick={() => setQuantity(quantity + 1)} className="qty-btn">+</button>
              </div>
            </div>
          </div>

          <div className="product-actions">
            <button
              className={`btn-add-to-cart ${addedToCart ? "added" : ""}`}
              onClick={handleAddToCart}
            >
              {addedToCart ? "✓ Added to Cart" : "Add to Cart"}
            </button>
          </div>

          <div className="product-details-section">
            <h3>Product Details</h3>
            <ul>
              <li><strong>Stock:</strong> {product.stock ? `${product.stock} items available` : "Out of stock"}</li>
              <li><strong>SKU:</strong> {product.sku || "N/A"}</li>
              <li><strong>Category:</strong> {product.category || "N/A"}</li>
              <li><strong>Weight:</strong> {product.weight || "N/A"}kg</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;