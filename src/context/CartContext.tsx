// CartContext.tsx
import { createContext, useContext , useState, useEffect, type ReactNode } from "react";

// 🔹 Types
export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  thumbnail: string;
  size?: string;
  color?: string;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (item: Pick<CartItem, "id" | "size" | "color">) => void;
  updateQuantity: (item: Pick<CartItem, "id" | "size" | "color">, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

// 🔹 Context
const CartContext = createContext<CartContextType | null>(null);

// 🔹 Provider
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Load from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("cart");
      if (stored) {
        setCartItems(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Failed to parse cart from localStorage", error);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Helper: compare items including variants
  const isSameItem = (a: CartItem, b: Pick<CartItem, "id" | "size" | "color">) =>
    a.id === b.id && a.size === b.size && a.color === b.color;

  // Add to cart
  const addToCart = (item: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => isSameItem(i, item));
      if (existing) {
        return prev.map((i) =>
          isSameItem(i, item) ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      }
      return [...prev, item];
    });
  };

  // Remove from cart
  const removeFromCart = (item: Pick<CartItem, "id" | "size" | "color">) => {
    setCartItems((prev) => prev.filter((i) => !isSameItem(i, item)));
  };

  // Update quantity
  const updateQuantity = (item: Pick<CartItem, "id" | "size" | "color">, quantity: number) => {
    if (quantity <= 0) return;
    setCartItems((prev) =>
      prev.map((i) => (isSameItem(i, item) ? { ...i, quantity } : i))
    );
  };

  // Clear cart
  const clearCart = () => setCartItems([]);

  // Totals
  const totalItems = cartItems.reduce((acc, i) => acc + i.quantity, 0);
  const totalPrice = cartItems.reduce((acc, i) => acc + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// 🔹 Hook
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};