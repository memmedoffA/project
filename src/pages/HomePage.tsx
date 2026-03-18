import HeroSection from "../components/HeroSection";
import BrandBar from "../components/BrandBar";
import ProductGrid from "../components/ProductGrid";
import Pagination from "../components/Pagination";
import { useEffect, useState } from "react";
import { getProducts } from "../api/productApi";
import "../styles/Home.css";

const HomePage = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const itemsPerPage = 12;

  useEffect(() => {
    setLoading(true);
    setError(null);
    const skip = (currentPage - 1) * itemsPerPage;
    getProducts(itemsPerPage, skip)
      .then((res) => {
        setProducts(res.products || []);
        setTotalProducts(res.total || 0);
      })
      .catch((err) => {
        setError("Failed to load products");
        console.error(err);
      })
      .finally(() => setLoading(false));
  }, [currentPage]);

  const totalPages = Math.ceil(totalProducts / itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="home-container">
      <HeroSection />
      <BrandBar />

      <div className="featured-section">
        <h2 className="section-title">Featured Products</h2>
        {loading && <div className="home-loading"><div className="spinner" style={{ margin: "0 auto" }}></div><p>Loading products...</p></div>}
        {error && <div className="home-error"><p>{error}</p><button onClick={() => window.location.reload()}>Retry</button></div>}
        {!loading && !error && products.length === 0 && (
          <div className="home-loading"><p>No products available</p></div>
        )}
        {!loading && !error && products.length > 0 && (
          <div className="featured-products-grid">
            <ProductGrid products={products} />
          </div>
        )}
      </div>

      {!loading && !error && products.length > 0 && totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalProducts}
          itemsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
};

export default HomePage;