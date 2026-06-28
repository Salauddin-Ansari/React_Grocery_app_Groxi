
import React, { useEffect, useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "./components/Layout/Layout";
import Home from "./components/Home/Home";
import Fruits from "./components/Fruits/Fruits";
import Dairy from "./components/Dairy/Dairy";
import SeaFood from "./components/SeaFood/SeaFood";
import AllProducts from "./components/AllProducts/AllProducts";

const App = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const pageWrapper =
    "bg-white dark:bg-zinc-900 min-h-screen transition-all duration-300";

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <div className={pageWrapper}>
          <Layout toggleTheme={toggleTheme} theme={theme} />
        </div>
      ),
      children: [
        {
          index: true,
          element: (
            <div className={pageWrapper}>
              <Home toggleTheme={toggleTheme} theme={theme} />
            </div>
          ),
        },
        {
          path: "fruits",
          element: (
            <div className={pageWrapper}>
              <Fruits toggleTheme={toggleTheme} theme={theme} />
            </div>
          ),
        },
        {
          path: "dairy",
          element: (
            <div className={pageWrapper}>
              <Dairy />
            </div>
          ),
        },
        {
          path: "seafood",
          element: (
            <div className={pageWrapper}>
              <SeaFood />
            </div>
          ),
        },
        {
          path: "allproducts",
          element: (
            <div className={pageWrapper}>
              <AllProducts />
            </div>
          ),
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
