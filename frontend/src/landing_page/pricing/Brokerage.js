import React from "react";

function Brokerage() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 text-center border-top">
        <div className="col-12 col-md-8 p-4">
          <h3 className="fs-5">About this demo platform</h3>
          <ul
            className="text-muted"
            style={{ textAlign: "left", lineHeight: "2.5", fontSize: "14px" }}
          >
            <li>All orders are simulated. No real money or real trades are involved.</li>
            <li>Prices and holdings are for demonstration and learning only.</li>
            <li>Your portfolio data is private and visible only to your account.</li>
            <li>Nothing on this platform is investment advice.</li>
          </ul>
        </div>

        <div className="col-12 col-md-4 p-4">
          <h3 className="fs-5">Curious about real charges?</h3>
          <p className="text-muted" style={{ fontSize: "14px" }}>
            Real brokers charge brokerage, taxes and fees. See how a real broker
            calculates them:
          </p>
          <a
            href="https://zerodha.com/brokerage-calculator"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none" }}
          >
            Zerodha brokerage calculator
          </a>
          <br />
          <a
            href="https://zerodha.com/charges"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none" }}
          >
            Zerodha list of charges
          </a>
          <p className="text-muted mt-3" style={{ fontSize: "12px" }}>
            External links to Zerodha, shown for reference only. Not affiliated.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;