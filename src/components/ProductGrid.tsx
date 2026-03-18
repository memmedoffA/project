import ProductCard from "./ProductCard";
import "./css/ProductGrid.css"
const ProductGrid = ({ products }: any) => {
  return (
    <div className="grid">
      {products.map((item: any) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
};

export default ProductGrid;