# MiniShop - Fashion E-Commerce Frontend

A modern, fully responsive fashion e-commerce frontend application built with React 18+, TypeScript, and Vite. Features a complete shopping experience with cart management, product filtering, dark mode, and comprehensive styling.

## ✨ Features

### Core Features
- ✅ **Responsive Design** - Mobile-first, works on all devices (480px to 4K)
- ✅ **Dark Mode** - Full dark/light theme support with localStorage persistence
- ✅ **Shopping Cart** - Add, remove, update quantities - persists to localStorage
- ✅ **Wishlist** - Save favorite items with visual indicators
- ✅ **Product Details** - Size, color selection with dynamic quantity control
- ✅ **Error Handling** - User-friendly error messages with retry functionality
- ✅ **Loading States** - Visual feedback during data fetch
- ✅ **Category Filtering** - Browse products by category with sorting options

### Technical Excellence
- TypeScript for type-safe development
- React Router v6 for SPA navigation
- Context API for state management (Cart & Wishlist)
- Axios for API integration
- CSS Variables for theme switching
- Accessible WCAG components
- Print-ready styles

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# Clone or navigate to project
cd project

# Install dependencies
npm install

# Start development server
npm run dev

# Application runs at http://localhost:5173
```

### Building for Production

```bash
# Build optimized production bundle
npm run build

# Preview production build locally
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.tsx              # Navigation & dark mode toggle
│   ├── Footer.tsx              # Footer with links
│   ├── HeroSection.tsx         # Landing banner
│   ├── BrandBar.tsx            # Featured brands
│   ├── ProductCard.tsx         # Product card with wishlist
│   ├── ProductGrid.tsx         # Responsive product grid
│   ├── Layout.tsx              # Main layout wrapper
│   └── css/                    # Component-specific styles
├── pages/
│   ├── HomePage.tsx            # Landing page
│   ├── CategoryPage.tsx        # Category with filters
│   ├── ProductDetailPage.tsx   # Product details with variants
│   └── CartPage.tsx            # Shopping cart
├── context/
│   ├── CartContext.tsx         # Cart state management
│   └── WishlistContext.tsx     # Wishlist state management
├── api/
│   ├── endpoints.ts            # API endpoint constants
│   └── productApi.ts           # API calls
├── styles/
│   ├── ProductDetail.css       # Product page styling
│   ├── Cart.css                # Cart page styling
│   ├── Category.css            # Category page styling
│   ├── Home.css                # Home page styling
│   └── Footer.css              # Footer styling
├── router/
│   └── AppRouter.tsx           # Route definitions
├── App.tsx
├── App.css
├── main.tsx
└── index.css                   # Global styles & CSS variables
```

## 🎨 Styling System

### CSS Variables
The application uses a comprehensive CSS variable system for theming:

**Light Mode:**
```css
--primary-color: #000
--bg-primary: #fff
--text-primary: #000
--accent-color: #f3e5ab
```

**Dark Mode:**
```css
--primary-color: #fff
--bg-primary: #1a1a1a
--text-primary: #fff
--accent-color: #d4af37
```

### Responsive Breakpoints
- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px  
- **Mobile**: 480px - 767px
- **Small Mobile**: < 480px

## 🛒 Cart System

### Features
- Add/remove items
- Update quantities dynamically
- Merge duplicate items (same product, size, color)
- Persistent storage (localStorage)
- Real-time total calculations
- Cart badge with item count

### Usage
```typescript
const { 
  cartItems,
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  totalItems,
  totalPrice 
} = useCart();
```

## 💔 Wishlist System

### Features
- Toggle items (add/remove)
- Visual heart indicator
- Persistent storage
- Easy access from product cards

### Usage
```typescript
const { 
  wishlistItems,
  toggleWishlist,
  isInWishlist 
} = useWishlist();
```

## 🌐 API Integration

**Base URL:** `https://dummyjson.com`

### Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /products?limit=20` | Fetch products |
| `GET /products/{id}` | Get product details |
| `GET /products/category/{slug}` | Get products by category |
| `GET /products/search?q={query}` | Search products |
| `GET /products/category-list` | List all categories |

## 🌙 Dark Mode

Dark mode is automatically detected from system preferences and can be toggled via the header. Preference is saved to localStorage.

```typescript
// Toggle theme from any component
const [theme, setTheme] = useState("light");
document.documentElement.setAttribute("data-theme", theme);
localStorage.setItem("theme", theme);
```

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels where needed  
- Keyboard navigation support
- Focus visible indicators
- Color contrast compliant
- Screen reader friendly

## 📱 Responsive Design

All components use:
- CSS Grid with `auto-fill` for flexible layouts
- Flexbox for alignment
- `clamp()` for responsive typography
- Media queries for major breakpoints
- Touch-friendly button sizes (44px+)

## 🔧 Customization

### Change Brand Name
Edit in [Header.tsx](src/components/Header.tsx)

### Update Colors
Edit CSS variables in [index.css](src/index.css)

### Modify API Base URL
Edit in [endpoints.ts](src/api/endpoints.ts)

### Add More Categories
Update routes in [AppRouter.tsx](src/router/AppRouter.tsx)

## 📊 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test on multiple devices
4. Submit a pull request

## 📝 License

This project is part of an internship program.

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [axios](https://axios-http.com)
- [CSS Variables](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [Responsive Web Design](https://web.dev/responsive-web-design-basics/)

---

**Built for:** Fashion E-Commerce Frontend Internship Project  
**Last Updated:** March 2026
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
