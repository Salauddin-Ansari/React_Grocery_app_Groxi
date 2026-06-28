

import React from "react";

const Banner = ({ title, bgImage }) => {
  return (
    <div
      
      className="h-[30vh] sm:h-[35vh] md:h-[40vh] lg:h-[50vh] 
                 mt-20 md:mt-25
                 flex justify-center items-center
                 bg-center bg-cover relative px-4"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Dark overlay */}
      <div className="bg-black/50 absolute inset-0"></div>

      <h2
        // Added responsive text sizes and padding
        className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl
                   text-zinc-200 bg-white/10
                   px-4 py-3 sm:px-6 sm:py-4 md:p-5
                   rounded-xl font-bold z-10
                   text-center max-w-full break-words"
      >
        {title}
      </h2>
    </div>
  );
};

export default Banner;
