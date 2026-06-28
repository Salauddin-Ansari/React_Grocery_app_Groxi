import React from "react";
import { FaHeart, FaPlus } from "react-icons/fa";
import ProductList from "../ProductList/ProductList";
import Button from "../Button/Button";

const Cards = ({ image, title, price }) => {
  return (
    <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-xl h-full">
      {/* Card Icons */}
      <div className="flex justify-between">
        <span className="text-3xl text-zinc-300">
          <FaHeart />
        </span>

      
        <button
          type="button"
          className="bg-gradient-to-b from-orange-400 to-orange-500 text-white text-xl px-4 py-3 rounded-lg"
        >
          <FaPlus />
        </button>
      </div>

      {/* Card Image */}
      <div className="w-full h-50">
        <img src={image} className="w-full h-full object-contain" />
      </div>

      {/* Card Content */}
      <div className="text-center">
        <h3 className="text-2xl dark:text-white">{title}</h3>
        <p className="text-2xl font-bold mt-4 mb-3 dark:text-white">${price}</p>

        {/* Button */}
        <Button content="Shop Now" />
      </div>
    </div>
  );
};

export default Cards;
