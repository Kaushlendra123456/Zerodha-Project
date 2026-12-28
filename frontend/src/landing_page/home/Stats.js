import React from "react";
import { Link } from "react-router-dom";

function Stats() {
  return (
    <div className="container p-3">
      <div className="row p-5">
        <div className="col-12 col-md-6 p-5">
          <h1 className="fs-2 mb-5">Built with care and clarity</h1>

          <h2 className="fs-4">Simple and clear</h2>
          <p className="text-muted">
            A clean dashboard that shows your holdings, positions and orders
            without clutter or confusing screens.
          </p>

          <h2 className="fs-4">No spam or gimmicks</h2>
          <p className="text-muted">
            No gamification and no annoying notifications. Just a fast app that
            you use at your own pace.
          </p>

          <h2 className="fs-4">Secure by design</h2>
          <p className="text-muted">
            Passwords are stored hashed and every request is verified with a JWT
            token, so each user sees only their own data.
          </p>

          <h2 className="fs-4">Learning-first project</h2>
          <p className="text-muted">
            Inspired by the workflow of modern discount brokers like Zerodha, and
            built to learn how a real trading platform works end to end.
          </p>
        </div>

        <div className="col-12 col-md-6 p-5">
          <img src="/media/ecosystem.png" alt="Trading ecosystem" style={{ width: "100%" }} />
          <div className="text-center mt-3">
            <Link to="/products" className="mx-4" style={{ textDecoration: "none" }}>
              Explore products <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </Link>
            <Link to="/signup" style={{ textDecoration: "none" }}>
              Try the demo <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;