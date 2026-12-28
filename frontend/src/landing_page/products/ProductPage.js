import React from "react";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Hero from "./Hero";
import Universe from "./Universe";

function ProductPage() {
  return (
    <>
      <Hero />

      <div className="container mt-5">
        <div className="alert alert-light border text-center" role="alert">
          The products below are real Zerodha products, shown here as the
          inspiration for this learning project. Pandey Stock Trading Platform
          is not affiliated with Zerodha. All names, logos and trademarks belong
          to their respective owners.
        </div>
      </div>

      <LeftSection
        imageURL="/media/kite.png"
        productName="Kite"
        productDesription="Zerodha's flagship trading platform with streaming market data, advanced charts and a clean UI. It inspired the trading dashboard in this project."
        tryDemo="https://kite.zerodha.com"
        learnMore="https://zerodha.com/products/"
        googlePlay=""
        appStore=""
      />
      <RightSection
        imageURL="/media/console.png"
        productName="Console"
        productDesription="Zerodha's central dashboard with in-depth reports and visualisations of your trades and investments. It inspired the portfolio and P&L views here."
        learnMore="https://console.zerodha.com"
      />

      <LeftSection
        imageURL="/media/coin.png"
        productName="Coin"
        productDesription="Zerodha's platform to buy direct mutual funds online, commission-free."
        tryDemo="https://coin.zerodha.com"
        learnMore="https://coin.zerodha.com"
        googlePlay=""
        appStore=""
      />
      <RightSection
        imageURL="/media/kiteconnect.png"
        productName="Kite Connect API"
        productDesription="Zerodha's HTTP/JSON APIs for building trading platforms and investment apps."
        learnMore="https://kite.trade"
      />

      <LeftSection
        imageURL="/media/varsity.png"
        productName="Varsity"
        productDesription="Zerodha's collection of stock market lessons, a great place to learn how markets work."
        tryDemo="https://zerodha.com/varsity"
        learnMore="https://zerodha.com/varsity"
        googlePlay=""
        appStore=""
      />

      <p className="text-center mt-5 mb-5">
        Want to see the technology behind this project? Check out the{" "}
        <a
          href="https://github.com/Kaushlendra123456/Zerodha-Project"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none" }}
        >
          source code on GitHub
        </a>
        .
      </p>

      <Universe />
    </>
  );
}

export default ProductPage;