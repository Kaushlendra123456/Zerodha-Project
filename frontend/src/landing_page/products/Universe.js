import React from "react";
import { Link } from "react-router-dom";

const partners = [
  { logo: "/media/smallcaseLogo.png", width: "180px", url: "https://smallcase.zerodha.com", text: "Thematic investing platform", name: "smallcase" },
  { logo: "/media/streakLogo.png", width: "180px", url: "https://streak.tech", text: "Algo and strategy platform", name: "Streak" },
  { logo: "/media/sensibullLogo.svg", width: "180px", url: "https://sensibull.com", text: "Options trading platform", name: "Sensibull" },
  { logo: "/media/zerodhaFundhouse.png", width: "180px", url: "https://zerodhafundhouse.com", text: "Asset management", name: "Zerodha Fund House" },
  { logo: "/media/goldenpiLogo.png", width: "180px", url: "https://goldenpi.com", text: "Bonds trading platform", name: "GoldenPi" },
  { logo: "/media/dittoLogo.png", width: "150px", url: "https://joinditto.in", text: "Insurance", name: "Ditto" },
];

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>Explore the wider trading ecosystem</h1>
        <p>
          These independent platforms are part of the Zerodha ecosystem. Visit
          them to extend your trading and investing experience.
        </p>

        {partners.map((p) => (
          <div className="col-12 col-md-4 p-3 mt-5" key={p.name}>
            <a href={p.url} target="_blank" rel="noopener noreferrer">
              <img src={p.logo} alt={p.name} style={{ width: p.width, maxWidth: "100%" }} />
            </a>
            <p className="text-small text-muted mt-2">{p.text}</p>
          </div>
        ))}

        <p className="text-muted mt-4" style={{ fontSize: "13px" }}>
          All logos and trademarks belong to their respective owners. Pandey
          Stock Trading Platform is not affiliated with these companies and
          shows them here only as references.
        </p>

        <Link
          to="/signup"
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto", minWidth: "180px" }}
        >
          Sign up for free
        </Link>
      </div>
    </div>
  );
}

export default Universe;