import React from "react";
import { Routes, Route } from "react-router-dom";
import AiPage from "./pages/AiPage.jsx";      // Update with .jsx extension
import MainPage from "./pages/allAimainpage.jsx";  // Update with .jsx extension
import Login from "./pages/Login.jsx"; // Update with .jsx extension

const RoutesComponent = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<MainPage />} />
      <Route path="/ai/:apiName" element={<AiPage />} />

    </Routes>
  );
};

export default RoutesComponent;
