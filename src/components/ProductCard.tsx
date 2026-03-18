import "./css/ProductCard.css";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }: any) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  return (
    <div
      className="card"
      onClick={() => navigate(`/product/${product.id}`)}
      style={{ cursor: "pointer" }}
    >
      <img src={product.thumbnail} alt={product.title} />

      <h3>{product.title}</h3>

      <p>${product.price}</p>

      <button
        onClick={(e) => {
          e.stopPropagation(); // detail səhifəyə getməsin
          addToCart(product);
        }}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;