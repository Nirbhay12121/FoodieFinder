import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../services/api";

function Menu() {
  const { restaurantId } = useParams();
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/restaurants/${restaurantId}/menu`)
      .then((res) => setMenu(res.data))
      .catch((err) => console.error("Error fetching menu", err));
  }, [restaurantId]);

  const addToCart = (item) => {
    setCart([...cart, { ...item, quantity: 1 }]);
  };

  const placeOrder = async () => {
    try {
      const res = await api.post("/orders", {
        userId: localStorage.getItem("userId"),
        restaurantId,
        items: cart,
      });
      alert("Order placed successfully!");
      navigate("/orders");
    } catch (error) {
      console.error("Order placement failed", error.response.data);
    }
  };

  return (
    <div>
      <h2>Menu</h2>
      {menu.map((item) => (
        <div key={item.id}>
          <h3>{item.name} - ₹{item.price}</h3>
          <button onClick={() => addToCart(item)}>Add to Cart</button>
        </div>
      ))}
      <button onClick={placeOrder} disabled={cart.length === 0}>Place Order</button>
      <Link to={`/reviews/${restaurantId}`}>View Reviews</Link>
    </div>
   

  );
}

export default Menu;
