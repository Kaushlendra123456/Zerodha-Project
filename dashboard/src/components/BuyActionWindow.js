import React, { useState, useContext } from "react";

import api from "../api";
import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid, mode, defaultPrice }) => {
  const { closeOrderWindow, refreshData } = useContext(GeneralContext);

  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(defaultPrice || 0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isBuy = mode === "BUY";
  const orderValue = (Number(stockQuantity) || 0) * (Number(stockPrice) || 0);

  const handleSubmit = async () => {
    setError("");

    const qty = Number(stockQuantity);
    const price = Number(stockPrice);

    if (!Number.isInteger(qty) || qty <= 0) {
      setError("Quantity must be a whole number greater than 0.");
      return;
    }
    if (!(price > 0)) {
      setError("Price must be greater than 0.");
      return;
    }

    setLoading(true);
    try {
      await api.post("/newOrder", { name: uid, qty, price, mode });
      refreshData();
      closeOrderWindow();
    } catch (err) {
      setError(err.response?.data?.error || "Order failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" id="buy-window">
      <div className="regular-order">
        <h4 style={{ margin: 0, color: isBuy ? "#4184f3" : "#ff5722" }}>
          {mode} {uid}
        </h4>

        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              min="1"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend style={{ color: "#666" }}>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>

        {error && <p className="order-error">{error}</p>}
      </div>

      <div className="buttons">
        <span>Order value ₹{orderValue.toFixed(2)}</span>
        <div>
          <button
            className="btn"
            style={{
              background: isBuy ? "#4184f3" : "#ff5722",
              border: "none",
              cursor: "pointer",
            }}
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Please wait..." : isBuy ? "Buy" : "Sell"}
          </button>
          <button
            className="btn btn-grey"
            style={{ border: "none", cursor: "pointer" }}
            onClick={closeOrderWindow}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;