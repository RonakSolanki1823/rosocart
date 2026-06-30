import { useEffect, useState, useRef } from "react";
import axios from "axios";

const userInfo = JSON.parse(localStorage.getItem("userInfo"));

const CATEGORIES = [
  "ALL", "ELECTRONICS", "FASHION", "HOME & KITCHEN",
  "BEAUTY", "SPORTS", "TOYS", "BOOKS", "GROCERY", "MOBILES"
];


const SLIDES = [
  {
    bg: "#0f3460",
    accent: "#e94560",
    tag: "BEST DEALS TODAY",
    heading: "Up to 80% Off\nTop Electronics",
    sub: "Smartphones, laptops, earbuds\nand accessories — all in one place.",
    cta: "SHOP ELECTRONICS",
    category: "ELECTRONICS",
    badge: "LIMITED TIME",
    badgeBg: "#e94560",
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=700&q=80",
  },
  {
    bg: "#ff6f00",
    accent: "#fff",
    tag: "FASHION SALE",
    heading: "Style for\nEvery Occasion",
    sub: "Top brands. New arrivals daily.\nMen, Women & Kids fashion.",
    cta: "SHOP FASHION",
    category: "FASHION",
    badge: "NEW ARRIVALS",
    badgeBg: "#fff",
    badgeText: "#ff6f00",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700&q=80",
  },
  {
    bg: "#1b5e20",
    accent: "#69f0ae",
    tag: "GROCERY & ESSENTIALS",
    heading: "Fresh Delivery\nto Your Door",
    sub: "Groceries, dairy, snacks and\nhousehold essentials — fast.",
    cta: "SHOP GROCERY",
    category: "GROCERY",
    badge: "2 HR DELIVERY",
    badgeBg: "#69f0ae",
    badgeText: "#1b5e20",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=700&q=80",
  },
  {
    bg: "#880e4f",
    accent: "#f48fb1",
    tag: "BEAUTY & WELLNESS",
    heading: "Look Good,\nFeel Amazing",
    sub: "Skincare, makeup, haircare\nand wellness at best prices.",
    cta: "SHOP BEAUTY",
    category: "BEAUTY",
    badge: "UP TO 60% OFF",
    badgeBg: "#f48fb1",
    badgeText: "#880e4f",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700&q=80",
  },
  {
    bg: "#e8f5e9",
    accent: "#2e7d32",
    tag: "SPORTS & FITNESS",
    heading: "Train Harder,\nLive Better",
    sub: "Gym equipment, sportswear\nand outdoor gear — all here.",
    cta: "SHOP SPORTS",
    category: "SPORTS",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=700&q=80",
    badge: "TOP RATED",
    badgeBg: "#2e7d32",
    badgeText: "#fff",
  },
];

const TRUST_BADGES = [
  {
    bg: "#e3f2fd",
    accent: "#1565c0",
    icon: "ti-truck-delivery",
    title: "Free Delivery",
    sub: "On orders over ₹499",
  },
  {
    bg: "#fff8e1",
    accent: "#e65100",
    icon: "ti-bolt",
    title: "Flash Deals",
    sub: "New offers every hour",
  },
  {
    bg: "#e8f5e9",
    accent: "#2e7d32",
    icon: "ti-shield-check",
    title: "Secure Payments",
    sub: "100% protected checkout",
  },
  {
    bg: "#fce4ec",
    accent: "#c2185b",
    icon: "ti-refresh",
    title: "Easy Returns",
    sub: "10-day return policy",
  },
];

const CATEGORY_ICONS = {
  "ALL": "ti-layout-grid",
  "ELECTRONICS": "ti-device-laptop",
  "FASHION": "ti-shirt",
  "HOME & KITCHEN": "ti-home",
  "BEAUTY": "ti-sparkles",
  "SPORTS": "ti-ball-football",
  "TOYS": "ti-mood-happy",
  "BOOKS": "ti-book",
  "GROCERY": "ti-shopping-cart",
  "MOBILES": "ti-device-mobile",
};

export default function Home({ search }) {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [page, setPage] = useState(1);
  const [slide, setSlide] = useState(0);
  const [animating, setAnimating] = useState(false);
  const totalPages = 4;
  const timerRef = useRef(null);

  const filteredProducts = products.filter((p) => {
  const matchesCategory =
    activeCategory === "ALL" ||
    p.category?.toUpperCase() === activeCategory;

  const matchesSearch =
    p.name?.toLowerCase().includes(search.toLowerCase());

  return matchesCategory && matchesSearch;
});

  const addToCart = async (productId, productName) => {
  if (!userInfo) {
    window.location.href = "/login";
    return;
  }

  try {
    await axios.post(
      "http://localhost:5000/api/cart",
      { productId, qty: 1 },
      {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      }
    );
  } catch (error) {
    console.error(error);
  }
};

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/products");
        setProducts(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      triggerSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timerRef.current);
  }, [slide]);


  const triggerSlide = (indexOrFn) => {
    const next = typeof indexOrFn === "function" ? indexOrFn(slide) : indexOrFn;
    if (next === slide) return;
    setAnimating(true);
    setTimeout(() => { setSlide(next); setAnimating(false); }, 280);
    clearInterval(timerRef.current);
  };

  const current = SLIDES[slide];
  const isDark = !current.bg.startsWith("#e") && !current.bg.startsWith("#f");
  const textColor = isDark ? "#fff" : "#111";
  const mutedColor = isDark ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.5)";

  return (
    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", backgroundColor: "#f5f5f5", minHeight: "100vh", color: "#111" }}>

      {/* Tabler Icons */}
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/dist/tabler-icons.min.css" />

      {/* ── CATEGORY NAV BAR ── */}
      <div style={{
        backgroundColor: "#fff",
        borderBottom: "1px solid #e0e0e0",
        padding: "0 40px",
        display: "flex",
        gap: 0,
        overflowX: "auto",
        scrollbarWidth: "none",
      }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              padding: "12px 20px",
              fontSize: 11,
              fontWeight: activeCategory === cat ? 700 : 500,
              letterSpacing: "0.04em",
              cursor: "pointer",
              border: "none",
              borderBottom: activeCategory === cat ? "2px solid #e65100" : "2px solid transparent",
              background: "none",
              color: activeCategory === cat ? "#e65100" : "#555",
              whiteSpace: "nowrap",
              transition: "all 0.15s",
            }}
          >
            <i className={`ti ${CATEGORY_ICONS[cat] || "ti-package"}`} style={{ fontSize: 18 }} aria-hidden="true" />
            {cat}
          </button>
        ))}
      </div>

      {/* ── HERO SLIDESHOW ── */}
      <div style={{
        backgroundColor: current.bg,
        transition: "background-color 0.5s ease",
        position: "relative",
        overflow: "hidden",
        height: 400,
        display: "flex",
        alignItems: "center",
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 80px",
          width: "100%",
          boxSizing: "border-box",
          opacity: animating ? 0 : 1,
          transform: animating ? "translateY(10px)" : "translateY(0)",
          transition: "opacity 0.28s ease, transform 0.28s ease",
        }}>
          {/* Left */}
          <div style={{ maxWidth: 460 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <span style={{
                backgroundColor: current.badgeBg || current.accent,
                color: current.badgeText || (isDark ? "#111" : "#fff"),
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.1em",
                padding: "4px 10px",
                borderRadius: 2,
              }}>
                {current.badge || current.tag}
              </span>
            </div>
            <h2 style={{
              fontSize: 52,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: textColor,
              margin: "0 0 14px",
              lineHeight: 1.05,
              whiteSpace: "pre-line",
            }}>
              {current.heading}
            </h2>
            <p style={{
              fontSize: 14,
              color: mutedColor,
              margin: "0 0 30px",
              lineHeight: 1.7,
              whiteSpace: "pre-line",
            }}>
              {current.sub}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <button
                onClick={() => setActiveCategory(current.category)}
                style={{
                  padding: "12px 32px",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  background: current.accent,
                  color: current.badgeText || (isDark ? "#111" : "#fff"),
                  border: "none",
                  borderRadius: 2,
                  cursor: "pointer",
                  transition: "transform 0.15s, opacity 0.15s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.88"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                {current.cta} →
              </button>
              <span style={{ fontSize: 12, color: mutedColor, letterSpacing: "0.05em", cursor: "pointer", textDecoration: "underline" }}>
                View all deals
              </span>
            </div>
          </div>

          {/* Right: Image */}
          <div style={{
            width: 360,
            height: 320,
            flexShrink: 0,
            overflow: "hidden",
            borderRadius: 8,
            boxShadow: isDark ? "0 20px 60px rgba(0,0,0,0.4)" : "0 20px 60px rgba(0,0,0,0.12)",
          }}>
            <img
              src={current.image}
              alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>
        </div>

        {/* Arrows */}
        {[
          { fn: () => triggerSlide((s) => (s - 1 + SLIDES.length) % SLIDES.length), side: "left", pts: "15 18 9 12 15 6" },
          { fn: () => triggerSlide((s) => (s + 1) % SLIDES.length), side: "right", pts: "9 18 15 12 9 6" },
        ].map(({ fn, side, pts }) => (
          <button key={side} onClick={fn} style={{
            position: "absolute", top: "50%", [side]: 20,
            transform: "translateY(-50%)",
            background: "rgba(0,0,0,0.25)", backdropFilter: "blur(4px)",
            border: "none", borderRadius: "50%",
            width: 38, height: 38,
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", transition: "background 0.15s",
          }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(0,0,0,0.5)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(0,0,0,0.25)")}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points={pts} />
            </svg>
          </button>
        ))}

        {/* Dots */}
        <div style={{
          position: "absolute", bottom: 16, left: "50%",
          transform: "translateX(-50%)", display: "flex", gap: 6,
        }}>
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => triggerSlide(i)} style={{
              width: i === slide ? 22 : 6, height: 6, borderRadius: 3,
              background: i === slide ? current.accent : "rgba(255,255,255,0.4)",
              border: "none", cursor: "pointer", padding: 0,
              transition: "width 0.3s ease, background 0.3s ease",
            }} />
          ))}
        </div>
      </div>

      {/* ── TRUST BADGES ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 12,
        padding: "16px 40px",
        backgroundColor: "#f5f5f5",
      }}>
        {TRUST_BADGES.map(({ bg, accent, icon, title, sub }) => (
          <div key={title} style={{
            backgroundColor: bg,
            padding: "14px 18px",
            borderRadius: 6,
            display: "flex",
            alignItems: "center",
            gap: 12,
            cursor: "pointer",
            border: "1px solid transparent",
            transition: "border 0.15s",
          }}
            onMouseEnter={(e) => (e.currentTarget.style.border = `1px solid ${accent}`)}
            onMouseLeave={(e) => (e.currentTarget.style.border = "1px solid transparent")}
          >
            <i className={`ti ${icon}`} style={{ fontSize: 24, color: accent }} aria-hidden="true" />
            <div>
              <p style={{ fontSize: 13, fontWeight: 700, color: accent, margin: 0 }}>{title}</p>
              <p style={{ fontSize: 11, color: "#666", margin: "2px 0 0" }}>{sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── DEAL OF THE DAY STRIP ── */}
      <div style={{
        margin: "8px 40px 0",
        backgroundColor: "#fff",
        borderRadius: 8,
        padding: "20px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        border: "1px solid #e0e0e0",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{
            backgroundColor: "#e65100", color: "#fff",
            fontSize: 12, fontWeight: 700, padding: "6px 14px", borderRadius: 4,
            letterSpacing: "0.06em",
          }}>⚡ DEAL OF THE DAY</span>
          <span style={{ fontSize: 14, fontWeight: 600, color: "#111" }}>Samsung Galaxy S24 Ultra — <span style={{ color: "#e65100" }}>₹89,999</span> <span style={{ fontSize: 12, color: "#999", textDecoration: "line-through" }}>₹1,34,999</span></span>
          <span style={{ fontSize: 12, backgroundColor: "#e8f5e9", color: "#2e7d32", padding: "3px 8px", borderRadius: 4, fontWeight: 600 }}>33% OFF</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <span style={{ fontSize: 12, color: "#666" }}>Ends in: <span style={{ fontWeight: 700, color: "#e65100" }}>04:32:17</span></span>
          <button style={{
            padding: "8px 20px", fontSize: 12, fontWeight: 600,
            background: "#111", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer",
          }}>
            Grab Now
          </button>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <main style={{ padding: "24px 40px 0" }}>

        {/* Section header */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 24,
          paddingBottom: 16,
          borderBottom: "1px solid #e0e0e0",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 4, height: 28, backgroundColor: "#e65100", borderRadius: 2 }} />
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0, letterSpacing: "-0.01em" }}>
                {activeCategory === "ALL" ? "Featured Products" : activeCategory}
              </h2>
              <p style={{ fontSize: 12, color: "#888", margin: "2px 0 0" }}>
                {activeCategory === "ALL" ? "Handpicked deals across all categories" : `Best deals in ${activeCategory}`}
              </p>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 12, color: "#666" }}>Sort by:</span>
            <select style={{
              fontSize: 12, padding: "6px 10px",
              border: "1px solid #ccc", borderRadius: 4,
              background: "#fff", color: "#111", cursor: "pointer",
            }}>
              <option>Popularity</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest First</option>
              <option>Rating</option>
            </select>
          </div>
        </div>

        {/* ── PRODUCT GRID ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "16px",
        }}>
          {filteredProducts.length > 0
  ? filteredProducts.map((product, idx) => (
      <ProductCard
        key={product._id}
        product={product}
        isNew={idx === 0}
        addToCart={addToCart}
      />
    ))
  : (
      <p style={{ gridColumn: "span 4", textAlign: "center", padding: "40px", color: "#888" }}>
        No products available
      </p>
    )}
        </div>

        {/* ── PAGINATION ── */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "48px 0 32px" }}>
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            style={{
              padding: "8px 16px", fontSize: 12, fontWeight: 500,
              border: "1px solid #ccc", background: "#fff", color: "#111",
              borderRadius: 4, cursor: "pointer",
            }}
          >
            ← Prev
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              style={{
                width: 36, height: 36, fontSize: 13, fontWeight: page === i + 1 ? 700 : 400,
                border: page === i + 1 ? "2px solid #e65100" : "1px solid #ccc",
                background: page === i + 1 ? "#fff5f0" : "#fff",
                color: page === i + 1 ? "#e65100" : "#111",
                borderRadius: 4, cursor: "pointer",
              }}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            style={{
              padding: "8px 16px", fontSize: 12, fontWeight: 500,
              border: "1px solid #ccc", background: "#fff", color: "#111",
              borderRadius: 4, cursor: "pointer",
            }}
          >
            Next →
          </button>
        </div>
      </main>

      {/* ── FOOTER ── */}
      <footer style={{ backgroundColor: "#111", color: "#fff", padding: "48px 40px 24px", marginTop: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>

          {/* Brand col */}
          <div>
            <p style={{ fontWeight: 800, fontSize: 18, letterSpacing: "0.08em", margin: "0 0 12px", color: "#fff" }}>ROSOCART</p>
            <p style={{ fontSize: 13, color: "#aaa", lineHeight: 1.7, margin: "0 0 20px", maxWidth: 220 }}>
              India's favourite online shopping destination for electronics, fashion, groceries, and everything in between.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              {["ti-brand-instagram", "ti-brand-twitter", "ti-brand-facebook", "ti-brand-youtube"].map((ic) => (
                <div key={ic} style={{
                  width: 34, height: 34, borderRadius: "50%",
                  backgroundColor: "#222", display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer",
                }}>
                  <i className={`ti ${ic}`} style={{ fontSize: 16, color: "#aaa" }} aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>

          {[
            { heading: "SHOP", links: ["Electronics", "Fashion", "Mobiles", "Home & Kitchen", "Beauty", "Sports"] },
            { heading: "COMPANY", links: ["About Us", "Careers", "Press", "Blog", "Affiliate Program"] },
            { heading: "SUPPORT", links: ["Help Center", "Shipping Info", "Returns", "Track Order", "Contact Us"] },
            { heading: "ACCOUNT", links: ["My Orders", "Wishlist", "Profile", "Addresses", "Coupons"] },
          ].map(({ heading, links }) => (
            <div key={heading}>
              <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", margin: "0 0 16px", color: "#fff" }}>{heading}</p>
              {links.map((link) => (
                <p key={link} style={{ fontSize: 13, color: "#888", margin: "0 0 10px", cursor: "pointer", transition: "color 0.15s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}
                >{link}</p>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid #222", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ fontSize: 12, color: "#555", margin: 0 }}>© 2026 ROSOCART. ALL RIGHTS RESERVED.</p>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((t) => (
              <span key={t} style={{ fontSize: 12, color: "#555", cursor: "pointer" }}>{t}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProductCard({ product, isNew, addToCart }) {
  
  const [hovered, setHovered] = useState(false);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: "#fff",
        borderRadius: 6,
        border: hovered ? "1px solid #e65100" : "1px solid #e0e0e0",
        overflow: "hidden",
        cursor: "pointer",
        transition: "border 0.15s, box-shadow 0.15s",
        boxShadow: hovered ? "0 4px 20px rgba(0,0,0,0.1)" : "none",
      }}
    >
      <div style={{ position: "relative", backgroundColor: "#f5f5f5", aspectRatio: "1 / 1", overflow: "hidden" }}>
        {isNew && (
          <span style={{
            position: "absolute", top: 10, left: 10, zIndex: 2,
            background: "#e65100", color: "#fff",
            fontSize: 10, fontWeight: 700, letterSpacing: "0.06em",
            padding: "3px 8px", borderRadius: 2,
          }}>NEW</span>
        )}
        {discount && (
          <span style={{
            position: "absolute", top: 10, right: 10, zIndex: 2,
            background: "#2e7d32", color: "#fff",
            fontSize: 10, fontWeight: 700,
            padding: "3px 8px", borderRadius: 2,
          }}>{discount}% OFF</span>
        )}
        <img
          src={product.image || "https://via.placeholder.com/400x400/f5f5f5/aaa?text=No+Image"}
          alt={product.name}
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            transition: "transform 0.4s ease",
            transform: hovered ? "scale(1.05)" : "scale(1)",
          }}
        />
      </div>
      <div style={{ padding: "12px 14px 14px" }}>
        <p style={{ fontSize: 13, fontWeight: 600, margin: "0 0 4px", color: "#111", lineHeight: 1.4,
          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {product.name}
        </p>
        <p style={{ fontSize: 12, color: "#888", margin: "0 0 8px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {product.description}
        </p>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: "#111" }}>${product.price?.toLocaleString()}</span>
          {product.originalPrice && (
            <span style={{ fontSize: 12, color: "#aaa", textDecoration: "line-through" }}>
              ${product.originalPrice?.toLocaleString()}
            </span>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6 }}>
          {[1,2,3,4,5].map((s) => (
            <i key={s} className="ti ti-star-filled"
              style={{ fontSize: 11, color: s <= (product.rating || 4) ? "#f59e0b" : "#ddd" }}
              aria-hidden="true" />
          ))}
          <span style={{ fontSize: 11, color: "#888", marginLeft: 4 }}>({product.numReviews || "124"})</span>
        </div>
        <button
          style={{
            marginTop: 12, width: "100%", padding: "9px 0",
            fontSize: 12, fontWeight: 600, letterSpacing: "0.04em",
            background: hovered ? "#e65100" : "#fff",
            color: hovered ? "#fff" : "#e65100",
            border: "1.5px solid #e65100",
            borderRadius: 4, cursor: "pointer",
            transition: "all 0.2s",

          }}
          onClick={() => addToCart(product._id, product.name)}
        >
          <i className="ti ti-shopping-cart" style={{ fontSize: 13, marginRight: 6, verticalAlign: "-1px" }} aria-hidden="true" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
 
