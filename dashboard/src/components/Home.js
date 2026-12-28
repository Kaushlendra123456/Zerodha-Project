import React, { useEffect, useState } from "react";

import TopBar from "./TopBar";
import Dashboard from "./Dashboard";
import { UserContext } from "./UserContext";
import api from "../api";
import { getToken, logoutToFrontend } from "../auth";

const Home = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!getToken()) {
      logoutToFrontend();
      return;
    }

    api
      .get("/auth/me")
      .then((res) => setUser(res.data.user))
      .catch(() => logoutToFrontend());
  }, []);

  if (!user) {
    return <div className="loading-screen">Loading your dashboard...</div>;
  }

  return (
    <UserContext.Provider value={user}>
      <TopBar />
      <Dashboard />
    </UserContext.Provider>
  );
};

export default Home;