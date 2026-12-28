import React, { useState, useEffect, useContext } from "react";
import api from "../api";
import GeneralContext from "./GeneralContext";
import { useUser } from "./UserContext";

const compact = (n) => {
  const abs = Math.abs(n);
  if (abs >= 10000000) return (n / 10000000).toFixed(2) + "Cr";
  if (abs >= 100000) return (n / 100000).toFixed(2) + "L";
  if (abs >= 1000) return (n / 1000).toFixed(2) + "k";
  return n.toFixed(2);
};

const Summary = () => {
  const user = useUser();
  const { refreshKey } = useContext(GeneralContext);
  const [holdings, setHoldings] = useState([]);
  const [orderCount, setOrderCount] = useState(0);

  useEffect(() => {
    Promise.all([api.get("/allHoldings"), api.get("/allOrders")])
      .then(([h, o]) => {
        setHoldings(h.data);
        setOrderCount(o.data.length);
      })
      .catch(() => {});
  }, [refreshKey]);

  const investment = holdings.reduce((s, x) => s + x.avg * x.qty, 0);
  const current = holdings.reduce((s, x) => s + x.price * x.qty, 0);
  const pnl = current - investment;
  const pct = investment ? (pnl / investment) * 100 : 0;
  const pnlColor = pnl >= 0 ? "rgb(72, 194, 55)" : "rgb(250, 118, 78)";

  const firstName = user?.name ? user.name.split(" ")[0] : "User";

  return (
    <>
      <div className="username">
        <h6>Hi, {firstName}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({holdings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 style={{ color: pnlColor }}>
              {compact(pnl)}{" "}
              <small style={{ color: pnlColor }}>
                {pct >= 0 ? "+" : ""}
                {pct.toFixed(2)}%
              </small>
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{compact(current)}</span>
            </p>
            <p>
              Investment <span>{compact(investment)}</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Orders</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>{orderCount}</h3>
            <p>Total orders placed</p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;