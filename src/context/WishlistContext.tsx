import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

interface WishlistItem {
  id: number;
  name: string;
  thumbnail: string;
  price: number;
}

interface WishlistContextType {
  wishlistItems: WishlistItem[];
  toggleWishlist: (item: WishlistItem) => void;
  isInWishlist: (id: number) => boolean;
}

const WishlistContext = createContext<WishlistContextType | null>(null);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);

  // LOAD
  useEffect(() => {
    const stored = localStorage.getItem("wishlist");
    if (stored) setWishlistItems(JSON.parse(stored));
  }, []);

  // SAVE
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const toggleWishlist = (item: WishlistItem) => {
    const exists = wishlistItems.find((i) => i.id === item.id);

    if (exists) {
      setWishlistItems((prev) => prev.filter((i) => i.id !== item.id));
    } else {
      setWishlistItems((prev) => [...prev, item]);
    }
  };

  const isInWishlist = (id: number) => {
    return wishlistItems.some((i) => i.id === id);
  };

  return (
    <WishlistContext.Provider
      value={{ wishlistItems, toggleWishlist, isInWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

// 🔹 Hook
export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
};