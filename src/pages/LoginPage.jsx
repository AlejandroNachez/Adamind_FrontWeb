import React from "react";
import { FaUser, FaLock } from "react-icons/fa";
import "./css/Login.css";
import logo from "../assets/icon.png";

const LoginPage = () => {
  return (
    <div className="login-container">
      <div className="login-box">
        <div className="logo-circle">
          <img src={logo} alt="AdaMind Logo" className="logo-img" />
        </div>

        <form>
          <div className="input-group">
            <FaUser className="input-icon" />
            <input type="text" placeholder="Username" />
          </div>

          <div className="input-group">
            <FaLock className="input-icon" />
            <input type="password" placeholder="Password" />
          </div>

          <button type="submit" className="btn-login">
            Log In
          </button>
        </form>

        <a href="#" className="forgot-link">
          Forgot your password?
        </a>
      </div>
    </div>
  );
};

export default LoginPage;
