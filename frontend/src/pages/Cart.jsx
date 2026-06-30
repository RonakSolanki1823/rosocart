import { useEffect, useState } from "react";
import axios from "axios";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  // 🔥 FETCH CART
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/cart",
          {
            headers: {
              Authorization: `Bearer ${userInfo.token}`,
            },
          }
        );

        setCartItems(data);

        // ✅ correct cart count (sum of qty)
        const totalQty = data.reduce((acc, item) => acc + item.qty, 0);
        localStorage.setItem("cartCount", totalQty);
        window.dispatchEvent(new Event("cartUpdated"));

      } catch (error) {
        console.error(error);
      }
    };

    fetchCart();
  }, []);

  // ❌ REMOVE ITEM
  const removeHandler = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/cart/${id}`,
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      const updated = cartItems.filter((item) => item._id !== id);
      setCartItems(updated);

      // ✅ update cart badge
      const totalQty = updated.reduce((acc, item) => acc + item.qty, 0);
      localStorage.setItem("cartCount", totalQty);
      window.dispatchEvent(new Event("cartUpdated"));

    } catch (error) {
      console.error(error);
    }
  };

  // ➕ UPDATE QTY
  const updateQtyHandler = async (id, qty) => {
    if (qty < 1) return;

    try {
      const { data } = await axios.put(
        `http://localhost:5000/api/cart/${id}`,
        { qty },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      const updatedItems = cartItems.map((item) =>
        item._id === id ? { ...item, qty: data.qty } : item
      );

      setCartItems(updatedItems);

      // ✅ update cart badge
      const totalQty = updatedItems.reduce((acc, item) => acc + item.qty, 0);
      localStorage.setItem("cartCount", totalQty);
      window.dispatchEvent(new Event("cartUpdated"));

    } catch (error) {
      console.error(error);
    }
  };

  // 💰 TOTAL
  const total = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.qty,
    0
  );

  // 🧾 CHECKOUT
  const checkoutHandler = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/orders",
        {},
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      // clear cart
      setCartItems([]);

      localStorage.setItem("cartCount", 0);
      window.dispatchEvent(new Event("cartUpdated"));

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>

      {/* TITLE */}
      <h1 style={{ fontSize: 28, marginBottom: 10 }}>Your Cart</h1>
      <p style={{ color: "#777", marginBottom: 30 }}>
        Review your selections before checkout.
      </p>

      <div style={{ display: "flex", gap: 40 }}>

        {/* LEFT SIDE */}
        <div style={{ flex: 2 }}>
          {cartItems.length === 0 ? (
            <h3>Cart is empty 🛒</h3>
          ) : (
            cartItems.map((item) => (
              <div
                key={item._id}
                style={{
                  display: "flex",
                  gap: 20,
                  marginBottom: 20,
                  padding: 20,
                  border: "1px solid #eee",
                  borderRadius: 12,
                  alignItems: "center",
                }}
              >
                {/* IMAGE */}
                <img
                  src={item.product.image || "https://via.placeholder.com/100"}
                  alt=""
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: 10,
                    objectFit: "cover",
                  }}
                />

                {/* INFO */}
                <div style={{ flex: 1 }}>
                  <h3>{item.product.name}</h3>
                  <p style={{ color: "#888", fontSize: 13 }}>
                    {item.product.description}
                  </p>

                  <p
                    style={{
                      color: "#888",
                      cursor: "pointer",
                      fontSize: 12,
                      marginTop: 5,
                    }}
                    onClick={() => removeHandler(item._id)}
                  >
                    ✕ REMOVE
                  </p>
                </div>

                {/* QUANTITY */}
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <button onClick={() => updateQtyHandler(item._id, item.qty - 1)}>
                    -
                  </button>

                  <span>{item.qty}</span>

                  <button onClick={() => updateQtyHandler(item._id, item.qty + 1)}>
                    +
                  </button>
                </div>

                {/* PRICE */}
                <div style={{ fontWeight: "bold" }}>
                  ₹{item.product.price * item.qty}
                </div>
              </div>
            ))
          )}
        </div>

        {/* RIGHT SIDE */}
        <div
          style={{
            flex: 1,
            padding: 20,
            border: "1px solid #eee",
            borderRadius: 12,
            height: "fit-content",
          }}
        >
          <h3>Order Summary</h3>

          <div style={{ marginTop: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
              <span>Tax</span>
              <span>₹0</span>
            </div>

            <hr style={{ margin: "20px 0" }} />

            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold" }}>
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            {/* CHECKOUT */}
            <button
              onClick={checkoutHandler}
              style={{
                marginTop: 20,
                width: "100%",
                padding: 12,
                background: "black",
                color: "white",
                border: "none",
                borderRadius: 8,
                cursor: "pointer",
              }}
            >
              CHECKOUT NOW
            </button>

            <p style={{ fontSize: 12, color: "#888", marginTop: 10 }}>
              Secure payment 🔒
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;