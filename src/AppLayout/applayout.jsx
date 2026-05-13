import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

const AppLayout = () => {
  return (
    <div className="relative min-h-screen">
      <div className="relative z-10">
        <Navbar />
        <div className="pt-16">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AppLayout;
