import React from "react";

function Awards() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-12 col-md-6 p-5">
          <img src="/media/largestBroker.svg" alt="Trading platform overview" style={{ maxWidth: "100%" }} />
        </div>
        <div className="col-12 col-md-6 p-5 mt-5">
          <h1>Everything you need to track and trade</h1>
          <p className="mb-5">
            Pandey Stock Trading Platform brings your portfolio, orders and
            profit and loss together in one dashboard. Explore the same kinds
            of markets and instruments that real platforms offer:
          </p>
          <div className="row">
            <div className="col-6">
              <ul>
                <li><p>Stocks and equity holdings</p></li>
                <li><p>Intraday and delivery positions</p></li>
                <li><p>Buy and sell orders</p></li>
              </ul>
            </div>
            <div className="col-6">
              <ul>
                <li><p>Profit and loss tracking</p></li>
                <li><p>Watchlist and market view</p></li>
                <li><p>Secure, user-specific data</p></li>
              </ul>
            </div>
          </div>
          <p className="text-muted">
            Built with React.js, Node.js, Express.js, MongoDB Atlas and JWT
            authentication.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Awards;