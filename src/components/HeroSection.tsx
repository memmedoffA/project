import "./css/hero.css";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="container hero-content">
        
        <div>
          <h1>FIND CLOTHES THAT MATCHES YOUR STYLE</h1>
          <p>Browse our collections and find your style.</p>

          <button>Shop Now</button>

          <div className="stats">
            <div>200+ Brands</div>
            <div>2000+ Products</div>
          </div>
        </div>

        <img src="/images/hero.png" alt="" />
      </div>
    </section>
  );
};

export default HeroSection;