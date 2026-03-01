import { useState } from "react";
import { motion } from "framer-motion";
import "../styles/Login.css";

const Login = () => {
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="login-page">
      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="login-logo">🛒 MARKET</div>

        <h2 className="login-title">
          Log in to your account
        </h2>

        <div className="input-group">
          <input type="text" placeholder=" " required />
          <label>Login or email</label>
        </div>

        <div className="input-group">
          <input type="password" placeholder=" " required />
          <label>Password</label>
        </div>

        <div className="login-options">
          <label className="remember">
            <input type="checkbox" />
            Remember me
          </label>
          <span className="forgot">Forgot password?</span>
        </div>

        <button
          className={`primary-btn ${loading ? "loading" : ""}`}
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? <span className="spinner"></span> : "Log in"}
        </button>

        <div className="divider">
          <span>or</span>
        </div>

        <div className="social-row">
          <button className="social-btn google">G</button>
          <button className="social-btn vk">VK</button>
          <button className="social-btn telegram">TG</button>
          <button className="social-btn discord">D</button>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;