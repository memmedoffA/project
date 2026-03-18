# MiniShop - Developer Quick Reference

## 🚀 Quick Start

```bash
# Install & run
npm install && npm run dev

# App runs at http://localhost:5173
```

## 📁 Key Files

| File | Purpose |
|------|---------|
| `src/index.css` | Global styles + CSS variables |
| `src/App.css` | App-level styling |
| `src/main.tsx` | Context providers setup |
| `src/router/AppRouter.tsx` | Route definitions |
| `src/context/*` | State management |
| `src/api/productApi.ts` | API calls |

## 🎨 CSS Variables

```css
/* Apply variables in any component */
background: var(--bg-primary);
color: var(--text-primary);
border: 1px solid var(--border-color);
```

### Available Variables
- Colors: `--primary-color`, `--bg-primary`, `--bg-secondary`, `--text-primary`, `--text-secondary`, `--border-color`, `--accent-color`, `--error-color`, `--success-color`
- Effects: `--transition`, `--box-shadow`, `--box-shadow-lg`

## 🌙 Dark Mode Switching

```typescript
// Auto-detected, but can be forced:
document.documentElement.setAttribute("data-theme", "dark");
localStorage.setItem("theme", "dark");
```

All CSS changes apply automatically via CSS variables.

## 🛒 Using Cart

```typescript
import { useCart } from "../context/CartContext";

const { 
  cartItems,      // CartItem[]
  addToCart,      // (item: CartItem) => void
  removeFromCart, // (item: { id, size, color }) => void
  updateQuantity, // (item, qty) => void
  clearCart,      // () => void
  totalItems,     // number
  totalPrice      // number
} = useCart();

// Add to cart
addToCart({
  id: 1,
  name: "Product",
  price: 99.99,
  quantity: 1,
  thumbnail: "url",
  size: "M",
  color: "Black"
});
```

## 💔 Using Wishlist

```typescript
import { useWishlist } from "../context/WishlistContext";

const {
  wishlistItems,    // WishlistItem[]
  toggleWishlist,   // (item: WishlistItem) => void
  isInWishlist      // (id: number) => boolean
} = useWishlist();

// Toggle wishlist
toggleWishlist({
  id: 1,
  name: "Product",
  thumbnail: "url",
  price: 99.99
});

// Check if in wishlist
if (isInWishlist(productId)) {
  // Item is favorited
}
```

## 📱 Responsive Design Pattern

```css
/* Base styles (mobile first) */
.component {
  padding: 20px;
  grid-template-columns: 1fr;
}

/* Tablet */
@media (max-width: 768px) {
  .component {
    padding: 16px;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .component {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

## 🎯 Adding New Page

1. Create component in `src/pages/NewPage.tsx`
2. Create styles in `src/styles/NewPage.css`
3. Add route in `src/router/AppRouter.tsx`:

```typescript
<Route path="/new" element={<NewPage />} />
```

4. Import CSS in component:

```typescript
import "../styles/NewPage.css";
```

## 🔗 Navigation

```typescript
import { useNavigate } from "react-router-dom";

const navigate = useNavigate();
navigate("/cart");           // Go to page
navigate(-1);                // Go back
navigate("/product/123");    // With params
```

## 🌐 API Calls

```typescript
import { getProducts, getProductById } from "../api/productApi";

// Fetch products
const response = await getProducts(limit, skip);
const products = response.products;

// Fetch single product
const product = await getProductById(123);

// Error handling
try {
  const data = await getProducts();
} catch (error) {
  console.error("Failed to load:", error);
}
```

## 📝 Common Tasks

### Add Product Filter
1. Add state in component
2. Create filter UI
3. Filter products array
4. Re-render on change

### Change Colors
Edit in `src/index.css` CSS variables section:

```css
:root {
  --primary-color: #your-color;
  --accent-color: #your-color;
}
```

### Update Product Card
Edit `src/components/ProductCard.tsx` for card features
Edit `src/components/css/ProductCard.css` for styling

### Modify Header
Edit `src/components/Header.tsx` for nav items
Edit `src/components/css/header.css` for styles

## 🚨 Debugging

### Check Dark Mode
```javascript
document.documentElement.getAttribute("data-theme")
localStorage.getItem("theme")
```

### Check Cart in Console
```javascript
JSON.parse(localStorage.getItem("cart"))
```

### Check Wishlist in Console
```javascript
JSON.parse(localStorage.getItem("wishlist"))
```

## 📦 Key Dependencies

- **react**: UI library
- **react-router-dom**: Routing
- **axios**: HTTP client
- **typescript**: Type checking
- **vite**: Build tool

## ✅ Testing Checklist

Before pushing code:
- [ ] Component renders without errors
- [ ] Responsive on desktop (1024px+)
- [ ] Responsive on tablet (768px)
- [ ] Responsive on mobile (480px)
- [ ] Dark mode works
- [ ] Cart updates correctly
- [ ] Wishlist toggles correctly
- [ ] Images load with fallback
- [ ] Navigation works
- [ ] Forms are accessible

## 🎓 Component Template

```typescript
import "../styles/Component.css";
import { useEffect, useState } from "react";

const MyComponent = () => {
  const [state, setState] = useState(false);

  useEffect(() => {
    // Setup logic
  }, []);

  return (
    <div className="component">
      <h2>Title</h2>
      <p>Content</p>
    </div>
  );
};

export default MyComponent;
```

## 🔐 TypeScript Tips

```typescript
// Type props
interface Props {
  id: number;
  name: string;
  onClick?: () => void;
}

// Type state
const [count, setCount] = useState<number>(0);

// Type API responses
interface Product {
  id: number;
  title: string;
  price: number;
}
```

## 📚 Resources

- [React Docs](https://react.dev)
- [React Router](https://reactrouter.com/docs)
- [axios](https://axios-http.com/docs/intro)
- [MDN CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [TypeScript](https://www.typescriptlang.org/docs)

---

**Remember:** Check the main README.md for complete documentation!
