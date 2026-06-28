import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GoHeartFill } from "react-icons/go";
import { IoSearch } from "react-icons/io5";
import { HiShoppingBag } from "react-icons/hi";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { TbMenu2, TbMenu3 } from "react-icons/tb";

const Navbar = ({ toggleTheme, theme }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`bg-white fixed top-0 left-0 right-0 dark:bg-zinc-900 transition-all duration-300 z-50 ${isScrolled ? "drop-shadow-[0px_4px_25px_rgba(0,0,0,0.1)]" : ""}`}
    >
      <nav className="max-w-[1300px] mx-auto md:h-[14vh] h-[12vh] flex justify-between items-center px-11 md:px-0">
        <Link className="md:text-3xl text-[28px] font-bold tracking-wider text-black dark:text-white">
          Gro<span className="text-orange-400 uppercase">x</span>i
        </Link>
        <ul className="md:flex items-center gap-x-15 hidden">
          <li>
            <Link className="font-semibold tracking-wider text-orange-500">
              Home
            </Link>
          </li>
          <li>
            <Link className="font-semibold tracking-wider dark:text-white text-zinc-800 hover:text-orange-500">
              About Us
            </Link>
          </li>
          <li>
            <Link className="font-semibold tracking-wider dark:text-white text-zinc-800 hover:text-orange-500">
              Process
            </Link>
          </li>
          <li>
            <Link className="font-semibold tracking-wider dark:text-white text-zinc-800 hover:text-orange-500">
              Contact Us
            </Link>
          </li>
        </ul>
        {/* Nav Action */}
        <div className="flex items-center gap-x-3 md:gap-x-5">
          <div className="md:flex items-center p-1 border-2 border-orange-500 rounded-full bg-white dark:bg-zinc-800 hidden">
            <input
              type="text"
              name="text"
              id="text"
              placeholder="Search..."
              autoComplete="off"
              className="flex-1 h-[5vh] focus:outline-none p-2 text-black dark:text-white"
            />
            <button className="bg-gradient-to-b from-orange-400 to-orange-600  text-white w-9 h-9 flex items-center justify-center rounded-full text-xl">
              <IoSearch className="cursor-pointer" />
            </button>
          </div>
          <Link className="text-zinc-800 dark:text-white text-2xl">
            <GoHeartFill />
          </Link>

          <Link className="text-zinc-800 dark:text-white text-2xl">
            <HiShoppingBag />
          </Link>

          {/* Dark Mode Button */}
          <button
            onClick={toggleTheme}
            className="text-3xl text-zinc-800 dark:text-yellow-400 cursor-pointer"
          >
            {theme === "light" ? <MdDarkMode /> : <MdLightMode />}
          </button>

          {/* Hamburger */}
          <Link
            className="text-zinc-800 text-3xl dark:text-white md:hidden"
            onClick={toggleMenu}
          >
            {showMenu ? <TbMenu3 /> : <TbMenu2 />}
          </Link>
        </div>

        {/* Responsive menu */}
        <ul
          className={`flex flex-col gap-y-12 bg-orange-500/15 rounded-xl backdrop-blur-xl  p-10 items-center gap-x-15 md:hidden absolute shadow-md top-30 -left-full transform -translate-x-1/2 transition-all duration-500 ${showMenu ? "left-1/2" : ""}`}
        >
          <li>
            <Link className="font-semibold tracking-wider text-orange-500">
              Home
            </Link>
          </li>
          <li>
            <Link className="font-semibold tracking-wider dark:text-white text-zinc-800 hover:text-orange-500">
              About Us
            </Link>
          </li>
          <li>
            <Link className="font-semibold tracking-wider dark:text-white text-zinc-800 hover:text-orange-500">
              Process
            </Link>
          </li>
          <li>
            <Link className="font-semibold tracking-wider dark:text-white text-zinc-800 hover:text-orange-500">
              Contact Us
            </Link>
          </li>
          <li className="flex items-center p-1 border-2 border-orange-500 rounded-full bg-white dark:bg-zinc-800 md:hidden">
            <input
              type="text"
              name="text"
              id="text"
              placeholder="Search..."
              autoComplete="off"
              className="flex-1 h-[5vh] focus:outline-none p-2 text-black dark:text-white"
            />
            <button className="bg-gradient-to-b from-orange-400 to-orange-600  text-white w-9 h-9 flex items-center justify-center rounded-full text-xl">
              <IoSearch className="cursor-pointer" />
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
