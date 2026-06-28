import React from "react";
import { Link } from "react-router-dom";
import { IoIosArrowForward } from "react-icons/io";

const Footer = () => {
  return (
    <footer className="bg-zinc-100 py-20 dark:bg-zinc-800 ">
      <div className="flex flex-wrap gap-y-12 max-w-[1400px] mx-auto px-10">
        <div className="flex-1 basis-[400px]">
          <Link className="md:text-3xl text-[28px] font-bold tracking-wider text-black dark:text-white">
            Gro<span className="text-orange-400 uppercase">x</span>i
          </Link>
          <p className="text-zinc-600 mt-6 max-w-[350px] dark:text-white">
            Bred for a high content of beneficial substances. Our products are
            all fresh and healthy
          </p>
          <p className="text-zinc-800 mt-6 dark:text-white">
            2025 &copy; All Rights Reserved
          </p>
        </div>

        <ul className="flex-1">
          <li>
            <h5 className="text-zinc-800 text-2xl font-bold dark:text-white">
              Company
            </h5>
          </li>
          <li className="mt-6">
            <Link className="text-zinc-800 hover:text-orange-500 dark:text-white">
              About
            </Link>
          </li>
          <li className="mt-6 dark:text-white">
            <Link>FAQ'S</Link>
          </li>
        </ul>

        <ul className="flex-1">
          <li>
            <h5 className="text-zinc-800 text-2xl font-bold dark:text-white">
              Support
            </h5>
          </li>
          <li className="mt-6">
            <Link className="text-zinc-800 hover:text-orange-500 dark:text-white">
              Support Center
            </Link>
          </li>
          <li className="mt-6">
            <Link className="text-zinc-800 hover:text-orange-500 dark:text-white">
              Feedback
            </Link>
          </li>
          <li className="mt-6">
            <Link className="text-zinc-800 hover:text-orange-500 dark:text-white">
              Contact Us
            </Link>
          </li>
        </ul>

        <div className="flex-1">
          <h5 className="text-zinc-800 text-2xl font-bold dark:text-white">
            Stay Connected
          </h5>
          <p className="mt-6 text-zinc-600 dark:text-white">
            Questions or Feedback?
            <br />
            We'd love to hear from you.
          </p>
          <div className="flex bg-white p-l rounded-md mt-6 dark:bg-zinc-900">
            <input
              type="email"
              name="email"
              id="email"
              autoComplete="off"
              placeholder="Email Address"
              className="h-[5vh] pl-4 flex-1 focus:outline-none dark:bg-zinc-900 dark:text-white "
            />
            <button className="bg-gradient-to-b from-orange-400 to-orange-500 p-2 rounded-lg text-white text-2xl hover:to-orange-600 cursor-pointer">
              <IoIosArrowForward />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
