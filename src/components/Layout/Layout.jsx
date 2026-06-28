import React from "react";
import Navbar from "../Navbar/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer";

const Layout = ({ toggleTheme, theme }) => {
  return (
    <div>
      <Navbar toggleTheme={toggleTheme} theme={theme} />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Layout;
