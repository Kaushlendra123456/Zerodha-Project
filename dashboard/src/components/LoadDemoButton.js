import React, { useContext, useState } from "react";
import api from "../api";
import GeneralContext from "./GeneralContext";

const LoadDemoButton = () => {
  const { refreshData } = useContext(GeneralContext);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleClick = async () => {
    setLoading(true);
    setError("");
    try {
      await api.post("/demo/load");
      refreshData();
    } catch (err) {
      setError(err.response?.data?.error || "Could not load demo data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        className="btn"
        style={{ border: "none", cursor: "pointer" }}
        onClick={handleClick}
        disabled={loading}
      >
        {loading ? "Loading..." : "Load demo portfolio"}
      </button>
      {error && <p className="order-error">{error}</p>}
    </div>
  );
};

export default LoadDemoButton;