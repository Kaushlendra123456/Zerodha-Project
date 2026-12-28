import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 border-bottom text-center">
        <h1>Pricing</h1>
        <h3 className="text-muted mt-3 fs-5">
          Free to use. No brokerage, no hidden charges, no real money involved.
        </h3>
      </div>

      <div className="row p-5 mt-5 text-center">
        <div className="col-12 col-md-4 p-4">
          <img src="/media/pricingEquity.svg" alt="Free account" style={{ maxWidth: "100%" }} />
          <h1 className="fs-3">Free account</h1>
          <p className="text-muted">
            Sign up and start using the dashboard at no cost. Creating an
            account and tracking your portfolio is completely free.
          </p>
        </div>

        <div className="col-12 col-md-4 p-4">
          <img src="/media/intradayTrades.svg" alt="Simulated orders" style={{ maxWidth: "100%" }} />
          <h1 className="fs-3">Free buy and sell orders</h1>
          <p className="text-muted">
            Place as many simulated buy and sell orders as you like. Orders
            update your holdings and average price, with ₹0 brokerage.
          </p>
        </div>

        <div className="col-12 col-md-4 p-4">
          <img src="/media/pricingEquity.svg" alt="Free analytics" style={{ maxWidth: "100%" }} />
          <h1 className="fs-3">Free portfolio analytics</h1>
          <p className="text-muted">
            Holdings, positions and profit and loss views are included for every
            user, with no premium plans.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;