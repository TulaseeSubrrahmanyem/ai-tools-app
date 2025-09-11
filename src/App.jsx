import React from "react";
import { BrowserRouter as Router, useLocation } from "react-router-dom";
import RoutesComponent from "./Routes";
import Header from "./components/header"; // 👈 your header component

const AppWrapper = () => {
  const location = useLocation();
  const hideHeader = location.pathname === "/login"; // hide on login

  return (
    <>
      {!hideHeader && <Header />}
      <RoutesComponent />
    </>
  );
};

const App = () => {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
};

export default App;
