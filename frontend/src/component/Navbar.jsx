import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import "./Navbar.css";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    // Fetch user data if logged in
    axios
      .get("http://localhost:5000/api/auth/user", { withCredentials: true })
      .then((res) => {
        setUser(res.data);
        // Fetch cart count if user is logged in
        if (res.data) {
          axios.get("http://localhost:5000/api/cart/count", { withCredentials: true })
            .then(cartRes => setCartCount(cartRes.data.count || 0))
            .catch(() => setCartCount(0));
        }
      })
      .catch(() => setUser(null));
  }, []);

  const handleLogout = () => {
    axios.post("http://localhost:5000/api/auth/logout", {}, { withCredentials: true })
      .then(() => {
        setUser(null);
        setCartCount(0);
      })
      .catch((err) => console.error("Logout Error:", err));
  };

  // Scroll effect for glass morphism
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Close dropdowns when scrolling
    window.addEventListener("scroll", () => {
      setMenuOpen(false);
      setMobileOpen(false);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scroll", () => {
        setMenuOpen(false);
        setMobileOpen(false);
      });
    };
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileOpen && !event.target.closest('.mobile-menu') && !event.target.closest('.hamburger')) {
        setMobileOpen(false);
      }
      if (menuOpen && !event.target.closest('.user-dropdown') && !event.target.closest('.user-menu-btn')) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [mobileOpen, menuOpen]);

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        {/* Brand Logo */}
        <div className="logo-container">
          <Link to="/" className="navbar-brand">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAzLLDb2xjz87SM9GqcHf1zssixh9m2-Xk-A&s"
              alt="FoodieFinder Logo"
              className="logo-img"
            />
          </Link>
        </div>

        {/* Desktop Navigation Links - Centered */}
        <div className="nav-links">
          <Link to="/" className="nav-link">
            <span className="nav-icon"></span> Home
          </Link>
          <Link to="/restaurants" className="nav-link">
            <span className="nav-icon"></span> Restaurants
          </Link>
          <Link to="/offers" className="nav-link">
            <span className="nav-icon"></span> Offers
          </Link>
          <Link to="/track" className="nav-link">
            <span className="nav-icon"></span> Track Order
          </Link>
          {user && (
            <Link to="/orders" className="nav-link">
              <span className="nav-icon"></span> Orders
            </Link>
          )}
        </div>

        {/* Right side actions */}
        <div className="right-actions">
          {/* Cart Icon */}
          <Link to="/cart" className="cart-icon">
            
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span> 
            )}
            Shop
          </Link>

          {/* User Menu / Auth Links */}
          {user ? (
            <div className="user-dropdown" style={{ position: "relative" }}>
              <button
                className="user-menu-btn nav-link auth-link"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                <span className="nav-icon">👤</span> {user.name} ▼
              </button>
              
              {menuOpen && (
                <div className="dropdown-menu">
                  <Link 
                    to="/profile" 
                    className="dropdown-item"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="dropdown-icon">👤</span> Profile
                  </Link>
                  <Link 
                    to="/settings" 
                    className="dropdown-item"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="dropdown-icon">⚙️</span> Settings
                  </Link>
                  <Link 
                    to="/orders" 
                    className="dropdown-item"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="dropdown-icon">📦</span> My Orders
                  </Link>
                  <div className="dropdown-divider" />
                  <button
                    className="dropdown-item logout-btn"
                    onClick={() => {
                      setMenuOpen(false);
                      handleLogout();
                    }}
                  >
                    <span className="dropdown-icon">🚪</span> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="nav-link auth-link">
                <span className="nav-icon"></span> Login
              </Link>
              <Link to="/register" className="nav-link auth-link register-btn">
                <span className="nav-icon"></span> Sign Up
              </Link>
            </>
          )}

          {/* Mobile Hamburger Menu */}
          <button
            className="hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${mobileOpen ? 'active' : ''}`}>
          <div className="mobile-menu-header">
            <h3>Menu</h3>
            <button 
              className="mobile-close-btn"
              onClick={() => setMobileOpen(false)}
            >
              ✕
            </button>
          </div>
          
          <div className="mobile-menu-content">
            <Link 
              to="/" 
              className="mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              <span className="mobile-icon">🏠</span> Home
            </Link>
            <Link 
              to="/restaurants" 
              className="mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              <span className="mobile-icon">🍽️</span> Restaurants
            </Link>
            <Link 
              to="/offers" 
              className="mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              <span className="mobile-icon">🎉</span> Offers
            </Link>
            <Link 
              to="/track" 
              className="mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              <span className="mobile-icon">🚚</span> Track Order
            </Link>
            
            {user ? (
              <>
                <Link 
                  to="/profile" 
                  className="mobile-link"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="mobile-icon">👤</span> Profile
                </Link>
                <Link 
                  to="/orders" 
                  className="mobile-link"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="mobile-icon">📦</span> My Orders
                </Link>
                <Link 
                  to="/cart" 
                  className="mobile-link cart-link"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="mobile-icon">🛒</span> Cart
                  {cartCount > 0 && (
                    <span className="mobile-cart-count">{cartCount}</span>
                  )}
                </Link>
                <button 
                  className="mobile-logout"
                  onClick={() => {
                    setMobileOpen(false);
                    handleLogout();
                  }}
                >
                  <span className="mobile-icon">🚪</span> Logout
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="mobile-auth-btn"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="mobile-icon">🔑</span> Login
                </Link>
                <Link 
                  to="/register" 
                  className="mobile-auth-btn signup-btn"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="mobile-icon">📝</span> Sign Up
                </Link>
              </>
            )}
          </div>
          
          <div className="mobile-menu-footer">
            <p className="app-name">FoodieFinder</p>
            <p className="app-tagline">Delicious food at your doorstep</p>
          </div>
        </div>
      </nav>
      
      {/* Add overlay when mobile menu is open */}
      {mobileOpen && (
        <div 
          className="mobile-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;