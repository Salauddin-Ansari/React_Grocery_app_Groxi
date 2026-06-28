import React from "react";
import Heading from "../Heading/Heading";
import { FaHeart, FaLeaf, FaShieldAlt, FaSeedling } from "react-icons/fa";
import Basket from "../../assets/basket-full-vegetables.png";

const Values = () => {
  const leftValues = value.slice(0, 2).map((item) => {
    return (
      <div
        key={item.id}
        className="flex md:flex-row-reverse items-center gap-7"
      >
        <div>
          <span className="flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full">
            {item.icon}
          </span>
        </div>

        <div className="md:text-right">
          <h3 className="text-zinc-800 text-3xl font-bold dark:text-white">
            {item.title}
          </h3>
          <p className="text-zinc-600 text-justify mt-2 dark:text-white">
            {item.para}
          </p>
        </div>
      </div>
    );
  });
  const rightValues = value.slice(2).map((item) => {
    return (
      <div key={item.id} className="flex items-center gap-7">
        <div>
          <span className="flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full">
            {item.icon}
          </span>
        </div>

        <div>
          <h3 className="text-zinc-800 text-3xl font-bold dark:text-white">
            {item.title}
          </h3>
          <p className="text-zinc-600 text-justify mt-2 dark:text-white">
            {item.para}
          </p>
        </div>
      </div>
    );
  });
  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading highlight="Our" heading="Value" />

        <div className="flex md:flex-row flex-col md:gap-5 gap-15 mt-15">
          {/* Left */}
          <div className="md:min-h-100 gap-15 flex flex-col justify-between">
            {leftValues}
          </div>

          <div className=" md:flex w-1/2 hidden">
            <img src={Basket} alt="" />
          </div>
          {/* Right */}
          <div className="md:min-h-100 gap-15 flex flex-col justify-between">
            {rightValues}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Values;

// const value = [
//   {
//     id: 1,
//     title: "Trust",
//     para: "",
//     icon: <FaHeart />,
//   },
//   {
//     id: 2,
//     title: "Always Fresh",
//     para: "",
//     icon: <FaLeaf />,
//   },
//   {
//     id: 3,
//     title: "Food Safety",
//     para: "",
//     icon: <FaShieldAlt />,
//   },
//   {
//     id: 4,
//     title: "100% Organic",
//     para: "",
//     icon: <FaSeedling />,
//   },
// ];

const value = [
  {
    id: 1,
    title: "Trust",
    para: "We build customer trust by delivering fresh and high-quality products every day. Your satisfaction and happiness are always our top priority.",
    icon: <FaHeart />,
  },
  {
    id: 2,
    title: "Always Fresh",
    para: "Our fruits and vegetables are carefully selected from trusted farms daily. We ensure freshness and great taste in every order.",
    icon: <FaLeaf />,
  },
  {
    id: 3,
    title: "Food Safety",
    para: "We follow strict hygiene and safety standards while handling all products. Every item is packed with care to maintain quality.",
    icon: <FaShieldAlt />,
  },
  {
    id: 4,
    title: "100% Organic",
    para: "We provide naturally grown organic products without harmful chemicals. Healthy eating starts with pure and organic ingredients.",
    icon: <FaSeedling />,
  },
];
