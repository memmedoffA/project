import "./css/header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="container header-content">
        <h2>
          <a href="/">SHOP.CO</a>
        </h2>

        <nav className="nav">
          <a>Shop</a>
          <a>On Sale</a>
          <a>New Arrivals</a>
        </nav>

        <div className="actions">
          <span>🔍</span>
          <span>🛒</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
