import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import { searchProducts } from "../api/productApi";
import "../styles/Search.css";

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (query.trim()) {
      setLoading(true);
      setError(null);
      searchProducts(query)
        .then((res) => setProducts(res.products || []))
        .catch((err) => {
          setError("Failed to search products");
          console.error(err);
        })
        .finally(() => setLoading(false));
    }
  }, [query]);

  return (
    <div className="search-container">
      <div className="search-header">
        <h1>Search Results</h1>
        <p>Results for: <strong>{query}</strong></p>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "60px 20px" }}>
          <div className="spinner" style={{ margin: "0 auto" }}></div>
          <p>Searching products...</p>
        </div>
      ) : error ? (
        <div style={{ textAlign: "center", padding: "60px 20px" }}>
          <p style={{ color: "var(--error-color)", marginBottom: "20px" }}>{error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <p>No products found for "{query}"</p>
          <button onClick={() => window.history.back()}>Go Back</button>
        </div>
      ) : (
        <>
          <div className="results-info">
            <p>Found {products.length} product{products.length !== 1 ? "s" : ""}</p>
          </div>
          <div className="search-results">
            <ProductGrid products={products} />
          </div>
        </>
      )}
    </div>
  );
};

export default SearchPage;
