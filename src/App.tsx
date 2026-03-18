import AppRouter from "./router/AppRouter";
import { CartProvider } from "./context/CartContext";

const App = () => {
  return (
    <CartProvider>
      <AppRouter />
    </CartProvider>
  );
};

export default App;