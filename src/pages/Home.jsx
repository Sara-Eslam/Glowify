import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5001/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      {/* Header Section */}
      <header style={headerStyle}>
        <h1 style={{ marginBottom: "0.5rem" }}>Welcome to GlowNaturally</h1>
        <p style={{ maxWidth: "500px", margin: "0 auto", fontSize: "1.1rem" }}>
          Discover our carefully curated natural skin care products designed to
          enhance your natural beauty and glow.
        </p>
      </header>

      {/* Products Section */}
      <section style={{ padding: "2rem" }}>
        <h2
          style={{
            color: "#5b4034",
            marginBottom: "1rem",
            textAlign: "center",
          }}
        >
          Featured Products
        </h2>

        {loading ? (
          <p style={{ textAlign: "center" }}>Loading products...</p>
        ) : (
          <div style={productsGridStyle}>
            {products.slice(0, 3).map((product) => (
              <div key={product.id} style={productCardStyle}>
                <img
                  src={product.image}
                  alt={product.name}
                  style={{ width: "100%", borderRadius: "10px" }}
                />
                <h3 style={{ color: "#5b4034" }}>{product.name}</h3>
                <p>{product.price} EGP</p>
              </div>
            ))}
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <Link to="/products" style={shopNowBtnStyle}>
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  );
}

const headerStyle = {
  backgroundColor: "#f5e2d3", // soft pink background
  padding: "4rem 2rem",
  textAlign: "center",
  color: "#5b4034",
};

const productsGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "1.5rem",
  maxWidth: "900px",
  margin: "0 auto",
};

const productCardStyle = {
  backgroundColor: "#fff",
  borderRadius: "10px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  padding: "1rem",
  textAlign: "center",
};

const shopNowBtnStyle = {
  backgroundColor: "#5b4034",
  color: "white",
  padding: "0.8rem 1.5rem",
  borderRadius: "5px",
  textDecoration: "none",
  fontWeight: "600",
  fontSize: "1.1rem",
};
