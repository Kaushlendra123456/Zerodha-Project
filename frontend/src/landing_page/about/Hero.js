import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 text-center">
          Building a smarter way to track and trade.
          <br />
          Simple, secure and built from the ground up.
        </h1>
      </div>

      <div
        className="row p-5 mt-5 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-12 col-md-6">
          <p>
            Pandey Stock Trading Platform is a full-stack investing and stocks
            dashboard, built to make portfolio tracking and order management
            simple, clear and fast.
          </p>
          <p>
            This project started with a simple goal: to understand how a real
            trading platform works end to end, from a secure login to placing a
            buy or sell order and watching the portfolio update on the
            dashboard.
          </p>
          <p>
            The platform is built with React.js on the frontend, Node.js and
            Express.js on the backend, and MongoDB Atlas as the cloud database.
            It is fully responsive and deployed on the cloud for fast,
            real-world performance.
          </p>
        </div>

        <div className="col-12 col-md-6">
          <p>
            Users can create an account, log in securely with JWT
            authentication, view their holdings and positions, place buy and
            sell orders, and see their profit and loss at a glance. Every user
            sees only their own data.
          </p>
          <p>
            Passwords are stored in hashed form, and protected API routes verify
            a token before any order or portfolio data is read or changed.
          </p>
          <p>
            Pandey Stock Trading Platform is a learning and demonstration
            project. It does not handle real money and does not execute real
            trades on any exchange. New features, better data visualisation and
            cleaner code are added as the project grows.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;