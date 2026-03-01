import React from "react";
import { FiLogIn, FiShoppingBag } from "react-icons/fi";
import "./Navbar.css";
import logoimg from "../../assets/logo.png";
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">

        <div
          className="logo"
          onClick={() => window.location.href = "/"}
        >
          <Link to="/login" className="nav-item">
            <img style={{ width: "92px", height: "36px", marginTop: "7px" }} src={logoimg} alt="" />
          </Link>
        </div>

        <div className="nav-right">
          <div className="nav-item">
            <FiLogIn size={16} />
            <span>LOGIN</span>
          </div>

          <div className="nav-divider"></div>

          <div className="nav-item">
            <FiShoppingBag size={16} />
            <span>CART (0) — $0.00</span>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Navbar;