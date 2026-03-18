import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import { getProductsByCategory } from "../api/productApi";

const CategoryPage = () => {
  const { slug } = useParams();
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    if (slug) {
      getProductsByCategory(slug).then((res) => setProducts(res.products));
    }
  }, [slug]);

  return (
    <div className="container" style={{ padding: "40px 0" }}>
      <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>{slug?.toUpperCase()}</h2>
      <ProductGrid products={products} />
    </div>
  );
};

export default CategoryPage;