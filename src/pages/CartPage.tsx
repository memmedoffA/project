import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "../styles/Cart.css";

const CartPage = () => {
  const { cartItems, totalPrice, totalItems, removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="cart-container">
      <h1 className="cart-title">Shopping Cart</h1>
      
      {totalItems === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty</p>
          <button onClick={() => navigate("/")}>Continue Shopping</button>
        </div>
      ) : (
        <div className="cart-items-section">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div
                key={`${item.id}-${item.size}-${item.color}`}
                className="cart-item"
              >
                <img
                  src={item.thumbnail}
                  alt={item.name}
                  className="cart-item-image"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://via.placeholder.com/100?text=Product";
                  }}
                />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>
                    {item.size && `Size: ${item.size}`}
                    {item.size && item.color && " | "}
                    {item.color && `Color: ${item.color}`}
                  </p>
                  <p className="cart-item-price">${item.price.toFixed(2)}</p>
                </div>
                <div className="qty-control">
                  <button
                    onClick={() =>
                      updateQuantity(
                        { id: item.id, size: item.size, color: item.color },
                        item.quantity - 1
                      )
                    }
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() =>
                      updateQuantity(
                        { id: item.id, size: item.size, color: item.color },
                        item.quantity + 1
                      )
                    }
                  >
                    +
                  </button>
                </div>
                <div className="cart-item-subtotal">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button
                  onClick={() =>
                    removeFromCart({ id: item.id, size: item.size, color: item.color })
                  }
                  className="cart-item-remove"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>FREE</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="cart-actions">
              <button className="btn-primary" onClick={() => navigate("/")}>
                Continue Shopping
              </button>
              <button className="btn-primary">Proceed to Checkout</button>
              <button className="btn-secondary" onClick={() => clearCart()}>
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;