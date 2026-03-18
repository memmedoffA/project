import "./css/ProductCard.css";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const ProductCard = ({ product }: any) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({
      id: product.id,
      name: product.title,
      price: product.price,
      quantity: 1,
      thumbnail: product.thumbnail || product.images?.[0] || "",
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist({
      id: product.id,
      name: product.title,
      thumbnail: product.thumbnail || product.images?.[0] || "",
      price: product.price,
    });
  };

  return (
    <div
      className="card"
      onClick={() => navigate(`/product/${product.id}`)}
      style={{ cursor: "pointer" }}
    >
      <button className={`card-wishlist ${inWishlist ? "active" : ""}`} onClick={handleWishlist}>
        {inWishlist ? "❤️" : "🤍"}
      </button>
      <img 
        src={product.thumbnail || product.images?.[0]} 
        alt={product.title}
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.src = "https://via.placeholder.com/250?text=Product";
        }}
      />

      <h3>{product.title}</h3>

      <p>${product.price.toFixed(2)}</p>

      <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;