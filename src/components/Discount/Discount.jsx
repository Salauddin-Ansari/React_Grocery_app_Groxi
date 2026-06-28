import React from "react";
import Button from "../../components/Button/Button.jsx";
import FreshFruits from "../../assets/fresh-fruits.png";

const Discount = () => {
  return (
    <section
      className="bg-zinc-100 dark:bg-zinc-800 bg-no-repeat bg-right bg-contain"
      style={{ backgroundImage: `url(${FreshFruits})` }}
    >
      <div className="dark:bg-zinc-800 md:dark:bg-transparent md:bg-transparent bg-zinc-100  flex md:flex-row flex-col max-w-[1400px] mx-auto px-10 py-10">
        <span className="text-6xl text-orange-500 font-bold transform md:-rotate-90 h-fit md:self-center">
          20%
        </span>
        <div className="max-w-[700px]">
          <h3 className="md:text-7xl text-4xl text-zinc-800 font-bold dark:text-white">
            First Order Discount!
          </h3>
          <p className="text-zinc-600 my-6 dark:text-white">
            Enjoy an exclusive first order discount on our grocery website! Shop
            fresh essentials and save big on your first purchase. Fast delivery
            and quality guranteed
          </p>
          <Button content="Get a Discount" />
        </div>
      </div>
    </section>
  );
};

export default Discount;
