import { useEffect, useState } from "react";
import { api } from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get(`/orders/${localStorage.getItem("userId")}`)
      .then((res) => setOrders(res.data))
      .catch((err) => console.error("Error fetching orders", err));
  }, []);

  return (
    <div>
      <h2>Your Orders</h2>
      {orders.map((order) => (
        <div key={order.id}>
          <h3>Order ID: {order.id}</h3>
          <p>Status: {order.status}</p>
        </div>
      ))}
    </div>
  );
}

export default Orders;
