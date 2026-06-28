import React from "react";

const Button = (props) => {
  return (
    <button className="bg-gradient-to-b from-orange-400 to-orange-600  text-white px-5 py-2 rounded-lg cursor-pointer md:text-lg text-md hover:scale-105 hover:to-orange-600 transition-all durantion-300">
      {props.content}
    </button>
  );
};

export default Button;
