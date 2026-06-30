import { useEffect, useState } from "react";
import axios from "axios";

function Orders() {
  const [orders, setOrders] = useState([]);

  // 🔐 Get logged-in user
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  // 🔥 Fetch orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/orders",
          {
            headers: {
              Authorization: `Bearer ${userInfo.token}`,
            },
          }
        );

        setOrders(data);
      } catch (error) {
        alert("Error fetching orders");
      }
    };

    fetchOrders();
  }, []);

  return (
    <div>
      <h2>My Orders 🧾</h2>

      {orders.length === 0 ? (
        <h3>No orders yet</h3>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            style={{
              border: "1px solid black",
              margin: "10px",
              padding: "10px",
            }}
          >
            <h3>Order ID: {order._id}</h3>
            <p>Total Price: ₹{order.totalPrice}</p>

            {/* 📦 Order items */}
            {order.orderItems.map((item) => (
              <div key={item._id}>
                <p>Product: {item.product.name}</p>
                <p>Quantity: {item.qty}</p>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;