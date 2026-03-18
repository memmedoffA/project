import "./css/header.css";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";

const Header = () => {
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const [theme, setTheme] = useState<string>("light");
  const [searchInput, setSearchInput] = useState("");
  const [showSearchBox, setShowSearchBox] = useState(false);

  useEffect(() => {
    // Load theme from localStorage
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchInput)}`);
      setSearchInput("");
      setShowSearchBox(false);
    }
  };

  return (
    <header className="header">
      <div className="container header-content">
        <h2>
          <a href="/" style={{ textDecoration: "none", color: "inherit" }}>SHOP.CO</a>
        </h2>

        <nav className="nav">
          <a href="/">Shop</a>
          <a href="/">On Sale</a>
          <a href="/">New Arrivals</a>
        </nav>

        <div className="actions">
          {showSearchBox ? (
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                placeholder="Search products..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                autoFocus
                className="search-input"
              />
              <button type="submit" className="search-btn">🔍</button>
            </form>
          ) : (
            <span 
              style={{ cursor: "pointer" }} 
              title="Search"
              onClick={() => setShowSearchBox(true)}
            >
              🔍
            </span>
          )}
          <span style={{ cursor: "pointer", fontSize: "1.2rem" }} onClick={toggleTheme} title="Toggle dark mode">{theme === "light" ? "🌙" : "☀️"}</span>
          <div
            style={{
              position: "relative",
              cursor: "pointer",
              display: "inline-block",
            }}
            onClick={() => navigate("/cart")}
          >
            <span title="Shopping cart">🛒</span>
            {totalItems > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-8px",
                  backgroundColor: "#ff0000",
                  color: "#fff",
                  borderRadius: "50%",
                  width: "20px",
                  height: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
              >
                {totalItems}
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
