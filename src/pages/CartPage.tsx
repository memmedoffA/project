import { useCart } from "../context/CartContext";

const CartPage = () => {
  const { cartItems, totalPrice, removeFromCart, updateQuantity } = useCart();

  return (
    <div>
      {cartItems.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>${item.price} x {item.quantity}</p>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
          <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
          <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
        </div>
      ))}
      <h2>Total: ${totalPrice}</h2>
    </div>
  );
};