import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import Pagination from "../components/Pagination";
import { getProductsByCategory } from "../api/productApi";
import "../styles/Category.css";

const CategoryPage = () => {
  const { slug } = useParams();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const itemsPerPage = 12;

  useEffect(() => {
    if (slug) {
      setCurrentPage(1);
      setLoading(true);
      setError(null);
      const skip = (currentPage - 1) * itemsPerPage;
      getProductsByCategory(slug)
        .then((res) => {
          const allProducts = res.products || [];
          setTotalProducts(allProducts.length);
          // Simple pagination on client side since API doesn't support skip/limit for categories
          const paginatedProducts = allProducts.slice(skip, skip + itemsPerPage);
          setProducts(paginatedProducts);
        })
        .catch((err) => {
          setError("Failed to load products");
          console.error(err);
        })
        .finally(() => setLoading(false));
    }
  }, [slug, currentPage]);

  const handleSort = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(totalProducts / itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="category-container">
      <div className="category-header">
        <h1 className="category-title">
          {slug ? slug.charAt(0).toUpperCase() + slug.slice(1) : "Products"}
        </h1>
        <p className="category-description">Browse our collection of {slug} products</p>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "60px 20px" }}>
          <div className="spinner" style={{ margin: "0 auto" }}></div>
          <p>Loading products...</p>
        </div>
      ) : error ? (
        <div style={{ textAlign: "center", padding: "60px 20px" }}>
          <p style={{ color: "var(--error-color)", marginBottom: "20px" }}>{error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <p>No products found in this category</p>
          <button onClick={() => window.history.back()}>Go Back</button>
        </div>
      ) : (
        <>
          <div className="filters-section">
            <div className="filters">
              <div className="filter-group">
                <h4>Sort By</h4>
                <div className="filter-options">
                  <select value={sortBy} onChange={handleSort} style={{ padding: "8px", borderRadius: "6px", border: "1px solid var(--border-color)" }}>
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="popular">Most Popular</option>
                  </select>
                </div>
              </div>
              <div className="filter-group">
                <h4>Price Range</h4>
                <div className="filter-options">
                  <div className="filter-option">
                    <input type="checkbox" id="price1" />
                    <label htmlFor="price1">Under $50</label>
                  </div>
                  <div className="filter-option">
                    <input type="checkbox" id="price2" />
                    <label htmlFor="price2">$50 - $100</label>
                  </div>
                  <div className="filter-option">
                    <input type="checkbox" id="price3" />
                    <label htmlFor="price3">$100 - $200</label>
                  </div>
                  <div className="filter-option">
                    <input type="checkbox" id="price4" />
                    <label htmlFor="price4">Over $200</label>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <ProductGrid products={products} />
            </div>
          </div>
        </>
      )}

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

export default CategoryPage;