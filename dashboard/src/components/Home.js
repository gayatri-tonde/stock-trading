import React from "react";

import Dashboard from "./Dashboard";
import { GeneralContextProvider } from "./GeneralContext";
import TopBar from "./TopBar";
import WatchList from "./WatchList";

const Home = () => {
  return (
    <div className="app-shell">
      <GeneralContextProvider>
        <WatchList />
      </GeneralContextProvider>
      <div className="main-panel">
        <TopBar />
        <Dashboard />
      </div>
    </div>
  );
};

export default Home;
