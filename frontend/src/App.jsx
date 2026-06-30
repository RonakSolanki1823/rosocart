import { Routes, Route } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";

const TablerIconsLink = () => (
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/dist/tabler-icons.min.css" />
);

function App() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // ✅ FIX: cartCount state, initialized from localStorage
  const [cartCount, setCartCount] = useState(
    parseInt(localStorage.getItem("cartCount")) || 0
  );

  const [search, setSearch] = useState("");

  // ✅ FIX: Listen for cartUpdated events fired by Cart.jsx
  useEffect(() => {
    const handleCartUpdate = () => {
      setCartCount(parseInt(localStorage.getItem("cartCount")) || 0);
    };
    window.addEventListener("cartUpdated", handleCartUpdate);
    return () => window.removeEventListener("cartUpdated", handleCartUpdate);
  }, []);

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    localStorage.removeItem("cartCount");
    window.location.reload();
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <TablerIconsLink />

      {/* NAVBAR */}
      <nav style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 40px",
        height: 56,
        borderBottom: "1px solid #e5e5e5",
        backgroundColor: "#000000",
      }}>
        {/* Logo */}
        <span
          style={{ fontWeight: 700, fontSize: 15, color: "#ffffff", letterSpacing: "0.08em", cursor: "pointer" }}
          onClick={() => (window.location.href = "/")}
        >
          ROSOCART
        </span>

        {/* Search Bar */}
<div style={{ position: "relative", width: 400 }}>
  
  {/* Search Icon */}
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#777"
    strokeWidth="2"
    style={{
      position: "absolute",
      top: "50%",
      left: 12,
      transform: "translateY(-50%)",
    }}
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>

  {/* Input */}
  <input
    type="text"
    placeholder="Search products..."
    onChange={(e) => setSearch(e.target.value)}
    style={{
      width: "100%",
      padding: "8px 36px 8px 36px",
      border: "1px solid #ccc",
      borderRadius: 25,
      outline: "none",
      fontSize: 13,
      boxSizing: "border-box",
    }}
  />

  {/* Clear Button */}
  {search && (
    <span
      onClick={() => setSearch("")}
      style={{
        position: "absolute",
        right: 12,
        top: "50%",
        transform: "translateY(-50%)",
        cursor: "pointer",
        fontSize: 14,
        color: "#888",
      }}
    >
      ✕
    </span>
  )}
</div>

        {/* Icons */}
        <div style={{ display: "flex", gap: 20, alignItems: "center" }}>

          {/* Cart Icon with badge */}
          <div
            style={{ position: "relative", cursor: "pointer" }}
            onClick={() => (window.location.href = "/cart")}
          >
            <svg width="22" height="22" viewBox="0 0 24 24"
              fill="none" stroke="#ffffff" strokeWidth="1.8"
              strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
            </svg>

            {/* ✅ Badge now works because cartCount is defined */}
            {cartCount > 0 && (
              <span style={{
                position: "absolute",
                top: -6, right: -8,
                background: "#e65100",
                color: "white",
                fontSize: 10,
                minWidth: 16,
                height: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                fontWeight: "bold",
                padding: "0 3px",
              }}>
                {cartCount}
              </span>
            )}
          </div>

          {/* User Icon + Dropdown */}
          <div ref={dropdownRef} style={{ position: "relative" }}>
            <svg
              onClick={() => setDropdownOpen((prev) => !prev)}
              style={{ cursor: "pointer", display: "block" }}
              width="18" height="18" viewBox="0 0 24 24"
              fill="none" stroke="#ffffff" strokeWidth="1.8"
              strokeLinecap="round" strokeLinejoin="round"
            >
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>

            {dropdownOpen && (
              <div style={{
                position: "absolute",
                top: "calc(100% + 12px)",
                right: 0,
                backgroundColor: "#fff",
                border: "0.5px solid #e5e5e5",
                borderRadius: 10,
                boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                minWidth: 200,
                zIndex: 1000,
                overflow: "hidden",
                animation: "fadeSlideDown 0.15s ease",
              }}>
                {userInfo && (
                  <div style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "12px 16px", borderBottom: "0.5px solid #f0f0f0",
                  }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: "50%",
                      backgroundColor: "#f0f0f0",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <i className="ti ti-user" style={{ fontSize: 16, color: "#555" }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#111" }}>
                        {userInfo.name || "My Account"}
                      </div>
                      <div style={{ fontSize: 11, color: "#888" }}>{userInfo.email || ""}</div>
                    </div>
                  </div>
                )}

                {userInfo ? (
                  <>
                    <DropdownItem icon="ti-package" label="Order History"
                      onClick={() => { window.location.href = "/orders"; setDropdownOpen(false); }} />
                    <DropdownItem icon="ti-user-circle" label="My Profile"
                      onClick={() => { window.location.href = "/profile"; setDropdownOpen(false); }} />
                    <div style={{ borderTop: "0.5px solid #f0f0f0", margin: "4px 0" }} />
                    <DropdownItem icon="ti-logout" label="Logout" onClick={logoutHandler} danger />
                  </>
                ) : (
                  <>
                    <DropdownItem icon="ti-login" label="Login"
                      onClick={() => { window.location.href = "/login"; setDropdownOpen(false); }} />
                    <DropdownItem icon="ti-user-plus" label="Register"
                      onClick={() => { window.location.href = "/register"; setDropdownOpen(false); }} />
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>

      <style>{`
        @keyframes fadeSlideDown {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <Routes>
        <Route path="/" element={<Home search={search} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </>
  );
}

function DropdownItem({ icon, label, onClick, danger }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "10px 16px", fontSize: 13, cursor: "pointer",
        color: danger ? "#e53e3e" : "#111",
        backgroundColor: hovered ? (danger ? "#fff5f5" : "#f7f7f7") : "transparent",
        transition: "background 0.12s",
      }}
    >
      <i className={`ti ${icon}`} style={{ fontSize: 16, color: danger ? "#e53e3e" : "#555" }} aria-hidden="true" />
      {label}
    </div>
  );
}

export default App;