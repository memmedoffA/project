import HeroSection from "../components/HeroSection";
import BrandBar from "../components/BrandBar";
import ProductGrid from "../components/ProductGrid";
import { useEffect, useState } from "react";
import { getProducts } from "../api/productApi";

const HomePage = () => {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    getProducts().then((res) => setProducts(res.products));
  }, []);

  return (
    <>
      <HeroSection />
      <BrandBar />

      <div className="container" style={{ padding: "40px 0" }}>
        <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>Featured Products</h2>
        <ProductGrid products={products} />
      </div>
    </>
  );
};

export default HomePage;