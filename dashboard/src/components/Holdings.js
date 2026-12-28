import React, { useState, useEffect, useContext } from "react";
import { VerticalGraph } from "./VerticalGraph";
import api from "../api";
import GeneralContext from "./GeneralContext";
import LoadDemoButton from "./LoadDemoButton";

const fmt = (n) =>
  Number(n).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const Holdings = () => {
  const { refreshKey } = useContext(GeneralContext);
  const [allHoldings, setAllHoldings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/allHoldings")
      .then((res) => setAllHoldings(res.data))
      .catch(() => setAllHoldings([]))
      .finally(() => setLoading(false));
  }, [refreshKey]);

  const labels = allHoldings.map((s) => s.name);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  const totalInvestment = allHoldings.reduce((sum, s) => sum + s.avg * s.qty, 0);
  const currentValue = allHoldings.reduce((sum, s) => sum + s.price * s.qty, 0);
  const totalPnl = currentValue - totalInvestment;
  const totalPct = totalInvestment ? (totalPnl / totalInvestment) * 100 : 0;

  if (loading) return <p>Loading holdings...</p>;

  if (allHoldings.length === 0) {
    return (
      <div className="empty-state">
        <p>You don't have any holdings yet.</p>
        <p>Hover over a stock in the watchlist and click Buy, or load a demo portfolio.</p>
        <LoadDemoButton />
      </div>
    );
  }

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>
          <tbody>
            {allHoldings.map((stock) => {
              const curValue = stock.price * stock.qty;
              const pnl = curValue - stock.avg * stock.qty;
              const netPct = stock.avg ? ((stock.price - stock.avg) / stock.avg) * 100 : 0;
              const profClass = pnl >= 0 ? "profit" : "loss";
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={stock._id}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td>{curValue.toFixed(2)}</td>
                  <td className={profClass}>{pnl.toFixed(2)}</td>
                  <td className={profClass}>{netPct.toFixed(2)}%</td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>{fmt(totalInvestment)}</h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>{fmt(currentValue)}</h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5 style={{ color: totalPnl >= 0 ? "rgb(72, 194, 55)" : "rgb(250, 118, 78)" }}>
            {fmt(totalPnl)} ({totalPct >= 0 ? "+" : ""}
            {totalPct.toFixed(2)}%)
          </h5>
          <p>P&L</p>
        </div>
      </div>

      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;