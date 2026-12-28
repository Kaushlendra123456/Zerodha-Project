import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(250,250,250)" }}>
      <div className="container border-top mt-5">
        <div className="row mt-5">
          <div className="col-12 col-md-4 mb-4">
            <img
              src="/media/pandey-logo.jpg"
              alt="Pandey Stock Trading Platform"
              style={{ width: "72px", height: "72px", borderRadius: "50%", objectFit: "cover" }}
              className="mb-2"
            />
            <h5 className="fw-bold">Pandey Stock Trading Platform</h5>
            <p className="text-muted">
              &copy; 2026 Pandey Stock Trading Platform. All rights reserved.
            </p>
          </div>

          <div className="col-6 col-md-2 mb-4">
            <p className="fw-semibold">Account</p>
            <Link to="/signup" style={{ textDecoration: "none" }}>Sign up</Link>
            <br />
            <Link to="/login" style={{ textDecoration: "none" }}>Login</Link>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <p className="fw-semibold">Explore</p>
            <Link to="/products" style={{ textDecoration: "none" }}>Products</Link>
            <br />
            <Link to="/pricing" style={{ textDecoration: "none" }}>Pricing</Link>
            <br />
            <Link to="/support" style={{ textDecoration: "none" }}>Support</Link>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <p className="fw-semibold">Company</p>
            <Link to="/about" style={{ textDecoration: "none" }}>About</Link>
          </div>
        </div>

        <div className="mt-4 mb-5 text-muted" style={{ fontSize: "14px" }}>
          <p>
            Pandey Stock Trading Platform is a full-stack portfolio and trading
            simulation project built for learning and demonstration. It is not a
            SEBI-registered broker, does not handle real money and does not
            execute real trades on any exchange. Prices and holdings shown are
            for demonstration only. Nothing here is investment advice.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;