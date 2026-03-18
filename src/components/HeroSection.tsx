import "./css/hero.css";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-content">
        <div>
          <h1>FIND CLOTHES THAT MATCHES YOUR STYLE</h1>
          <p>Browse our collections and find your perfect style. Discover trending fashion from top brands.</p>

          <button onClick={() => navigate("/")}>Shop Now</button>

          <div className="stats">
            <div className="stat-item">
              <div className="stat-number">200+</div>
              <div className="stat-label">International Brands</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">2000+</div>
              <div className="stat-label">High-Quality Products</div>
            </div>
          </div>
        </div>

        <img 
          src="https://images.summitmedia-digital.com/spotph/images/2022/07/01/multipurpose-products-6-1656661091.png" 
          alt="Fashion Hero" 
          className="hero-image"
        />
      </div>
    </section>
  );
};

export default HeroSection;