import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "../api/productApi";
import { useCart } from "../context/CartContext";

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    if (id) {
      getProductById(Number(id)).then(setProduct);
    }
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <div className="container" style={{ padding: "40px 0" }}>
      <div style={{ display: "flex", gap: "40px" }}>
        <img src={product.thumbnail} alt={product.title} style={{ width: "400px", borderRadius: "12px" }} />

        <div>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <h2>${product.price}</h2>

          <div style={{ marginTop: "20px" }}>
            <label>
              Size:
              <select style={{ marginLeft: "10px" }}>
                <option>M</option>
                <option>L</option>
                <option>XL</option>
              </select>
            </label>

            <label style={{ marginLeft: "20px" }}>
              Color:
              <select style={{ marginLeft: "10px" }}>
                <option>Black</option>
                <option>White</option>
                <option>Red</option>
              </select>
            </label>
          </div>

          <button
            style={{ marginTop: "20px", padding: "10px 20px", background: "black", color: "white", borderRadius: "8px" }}
            onClick={() => addToCart({ id: product.id, name: product.title, price: product.price, quantity: 1 })}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;