import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

export default function Navbar() {
  const { currentUser, logoutUser } = useContext(AuthContext);
  const { isDarkMode, toggleDarkMode } = useContext(ThemeContext);
  
  return (
    <nav className="navbar">
      <div className="navbar-logo-container">
        <img src="/logo.png" alt="Site Logo" className="navbar-logo" />
        <Link to="/" className="navbar-site-name">
          GlowNaturally
        </Link>
      </div>

      <div className="navbar-links">
        <Link to="/" className="navbar-link">Home</Link>
        <Link to="/about" className="navbar-link">About</Link>
        <Link to="/contact" className="navbar-link">Contact</Link>
        <Link to="/products" className="navbar-link">Products</Link>

        {currentUser ? (
          <>
            <Link to="/favorites" className="navbar-link">Favorites</Link>
            <Link to="/glow-test" className="navbar-link">Glow Test</Link>
            <Link to="/dashboard" className="navbar-link">Dashboard</Link>
            <button onClick={logoutUser} className="navbar-logout-btn">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="navbar-link">Login</Link>
            <Link to="/register" className="navbar-link">Register</Link>
          </>
        )}
        {currentUser?.isAdmin && (
  <Link to="/manage" className="navbar-link">Manage</Link>
)}

        {/* Dark mode toggle button always visible */}
        <button
          onClick={toggleDarkMode}
          style={{
            marginLeft: "1rem",
            padding: "0.3rem 0.6rem",
            cursor: "pointer",
            borderRadius: "4px",
            border: "1px solid #ccc",
            backgroundColor: isDarkMode ? "#444" : "#eee",
            color: isDarkMode ? "#eee" : "#333",
          }}
          aria-label="Toggle dark mode"
        >
          {isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>
    </nav>
  );
}
