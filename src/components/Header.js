import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AppContext } from "../context/AppContext";

const Header = () => {
  const { cart } = useContext(CartContext);
  const { toggleTheme, toggleLanguage, t, theme, language } = useContext(AppContext);

  return (
    <nav className={`navbar navbar-expand-lg ${theme === "dark" ? "navbar-dark bg-dark" : "navbar-light bg-light"} shadow`}>
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">{t.home}</Link>
        <div className="d-flex">
          <Link className="btn btn-outline-primary me-2" to="/cart">
            {t.cart} <span className="badge bg-danger">{cart.length}</span>
          </Link>
          <button className="btn btn-outline-secondary me-2" onClick={toggleTheme}>{theme === "light" ? "🌙" : "☀️"}</button>
          <button className="btn btn-outline-success" onClick={toggleLanguage}>{language === "en" ? "AR" : "EN"}</button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
