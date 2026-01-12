import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:5000/api/restaurants")
      .then((res) => {
        setRestaurants(res.data);
        setError(null);
      })
      .catch((err) => {
        console.error("Error fetching restaurants:", err);
        setError("Failed to load restaurants. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Filter restaurants based on search
  const filteredRestaurants = restaurants.filter(
    (restaurant) =>
      restaurant.name.toLowerCase().includes(search.toLowerCase()) ||
      restaurant.cuisine.toLowerCase().includes(search.toLowerCase())
  );

  const features = [
    {
      title: "Fast Delivery",
      desc: "Get your food delivered hot & fresh within minutes.",
      img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&auto=format&fit=crop",
    },
    {
      title: "Top Chefs",
      desc: "Hand-picked chefs creating unforgettable meals.",
      img: "https://images.unsplash.com/photo-1541542684-07b7b7b6b3c6?w=800&auto=format&fit=crop",
    },
    {
      title: "Hygiene First",
      desc: "Clean kitchens & fresh ingredients always.",
      img: "https://images.unsplash.com/photo-1516685018646-549f3c1a9d8b?w=800&auto=format&fit=crop",
    },
    {
      title: "Exclusive Deals",
      desc: "Enjoy offers & discounts on every order.",
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop",
    },
  ];

  return (
    <div className="home-container">
      {/* Hero Section - Will appear behind navbar */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-left">
            <h1 className="hero-title">
              <span className="animated-text">Crave it? Get it. Fast.</span>
            </h1>
            <p className="hero-subtitle">Discover top-rated restaurants and order delicious food in minutes.</p>

            <div className="hero-badges">
              <span className="badge">Free Delivery</span>
              <span className="badge">Top Rated</span>
              <span className="badge">Offers</span>
            </div>

            <div className="search-row">
              <input
                className="search-input"
                placeholder="Search for dishes or restaurants"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search restaurants"
              />
              <Link to="/restaurants" className="cta-btn">
                Explore All
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>Why Choose FoodieFinder?</h2>
        <div className="feature-grid">
          {features.map((f, idx) => (
            <div
              key={idx}
              className="feature-card"
              style={{ backgroundImage: `url(${f.img})` }}
            >
              <div className="feature-overlay" />
              <div className="feature-content">
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="restaurants-section">
        <div className="section-header">
          <h2>Top Restaurants Near You 🍽️</h2>
          {search && (
            <p className="search-results-info">
              Showing results for "{search}"
            </p>
          )}
        </div>

        {loading ? (
          <div className="loading-spinner">Loading restaurants...</div>
        ) : error ? (
          <div className="error-message">
            <p>{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="retry-btn"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            {filteredRestaurants.length > 0 ? (
              <div className="restaurant-list">
                {filteredRestaurants.map((restaurant) => (
                  <div key={restaurant.id} className="restaurant-card">
                    <img
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="restaurant-image"
                      loading="lazy"
                    />
                    <div className="restaurant-info">
                      <h3>{restaurant.name}</h3>
                      <p className="cuisine">{restaurant.cuisine}</p>
                      <p className="rating">⭐ {restaurant.rating || "4.0"}</p>
                      <Link
                        to={`/restaurant/${restaurant.id}`}
                        className="view-details-btn"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-results">
                <p>No restaurants found for "{search}"</p>
                <button 
                  onClick={() => setSearch("")} 
                  className="clear-search-btn"
                >
                  Clear Search
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
};

export default Home;