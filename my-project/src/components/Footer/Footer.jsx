import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-top">
        <div className="footer-container">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/newsletter">Join Our Email List</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-container">
          <p>© 2026 Theatre Company. All rights reserved.</p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;