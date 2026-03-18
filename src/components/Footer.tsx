import "../styles/Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>About MiniShop</h3>
          <p>Premium fashion e-commerce platform offering curated collections from top brands.</p>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Shop</a></li>
            <li><a href="/">About Us</a></li>
            <li><a href="/">Contact</a></li>
            <li><a href="/">Terms</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="/" aria-label="Facebook">📘</a>
            <a href="/" aria-label="Twitter">𝕏</a>
            <a href="/" aria-label="Instagram">📷</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {year} MiniShop. Built for internship project. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;