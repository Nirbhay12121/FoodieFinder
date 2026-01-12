import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/restaurants")
      .then((res) => {
        console.log(res.data); // ✅ Debugging
        setRestaurants(res.data);
      })
      .catch((err) => console.error("Error fetching restaurants:", err));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", color: "#333" }}>Restaurants List</h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {restaurants.length > 0 ? (
          restaurants.map((restaurant) => (
            <div
              key={restaurant.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "15px",
                width: "280px",
                textAlign: "center",
                backgroundColor: "#fff",
                boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
                transition: "transform 0.3s",
              }}
            >
              {/* Restaurant Image */}
              <img
                src={restaurant.image || "https://via.placeholder.com/250x150"}
                alt={restaurant.name}
                style={{
                  width: "100%",
                  height: "150px",
                  objectFit: "cover",
                  borderRadius: "6px",
                  marginBottom: "10px",
                }}
              />

              {/* Restaurant Info */}
              <h3 style={{ marginBottom: "8px", color: "#444" }}>
                {restaurant.name}
              </h3>
              <p style={{ fontSize: "14px", color: "#666" }}>
                {restaurant.address}
              </p>

              {/* Sample Menu Preview */}
              <div
                style={{
                  textAlign: "left",
                  margin: "10px 0",
                  fontSize: "14px",
                  color: "#333",
                }}
              >
                <strong>Popular Menu:</strong>
                <ul style={{ paddingLeft: "18px", marginTop: "5px" }}>
                  {restaurant.menu && restaurant.menu.length > 0 ? (
                    restaurant.menu.slice(0, 3).map((item, index) => (
                      <li key={index}>{item}</li>
                    ))
                  ) : (
                    <li>No menu available</li>
                  )}
                </ul>
              </div>

              {/* View Menu Button */}
              <Link
                to={`/menu/${restaurant.id}`}
                style={{
                  display: "inline-block",
                  marginTop: "10px",
                  padding: "8px 15px",
                  backgroundColor: "#ff6600",
                  color: "white",
                  textDecoration: "none",
                  borderRadius: "5px",
                }}
              >
                View Full Menu
              </Link>
            </div>
          ))
        ) : (
          <p
            style={{
              textAlign: "center",
              fontSize: "18px",
              color: "#666",
              marginTop: "50px",
            }}
          >
            Loading restaurants...
          </p>
        )}
      </div>
    </div>
  );
};

export default Restaurants;
