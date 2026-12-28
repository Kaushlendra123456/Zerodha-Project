import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getUser, clearSession, goToDashboard } from "../api";

function Navbar() {
  const [user, setUser] = useState(getUser());
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setUser(getUser());
  }, [location]);

  const handleLogout = () => {
    clearSession();
    setUser(null);
    navigate("/");
  };

  return (
    <nav
      className="navbar navbar-expand-lg border-bottom"
      style={{ backgroundColor: "#FFF" }}
    >
      <div className="container p-2">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img
            src="/media/pandey-logo.jpg"
            alt="Pandey Stock Trading Platform"
            style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover" }}
          />
          <span className="fw-bold ms-2" style={{ fontSize: "1.05rem", color: "#101a3d" }}>
            Pandey Stock Trading Platform
          </span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
            {user ? (
              <>
                <li className="nav-item">
                  <button
                    className="btn btn-primary btn-sm nav-link text-white"
                    onClick={goToDashboard}
                  >
                    Dashboard
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className="btn btn-outline-secondary btn-sm nav-link"
                    onClick={handleLogout}
                  >
                    Log out ({user.name.split(" ")[0]})
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link active" to="/login">
                    Log in
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" to="/signup">
                    Sign up
                  </Link>
                </li>
              </>
            )}
            <li className="nav-item">
              <Link className="nav-link active" to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/products">Products</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/pricing">Pricing</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/support">Support</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;