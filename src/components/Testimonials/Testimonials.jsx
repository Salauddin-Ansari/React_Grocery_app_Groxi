import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import Heading from "../Heading/Heading";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { FaStar } from "react-icons/fa";
import Customer1 from "../../assets/customer1.jpg";
import Customer2 from "../../assets/customer2.jpg";
import Customer3 from "../../assets/customer3.jpg";
import Customer4 from "../../assets/customer4.jpg";
import Customer5 from "../../assets/customer5.jpg";

const Testimonials = () => {
  return (
    <section>
      <div className="max-w-[1400px] px-10 mx-auto py-20">
        <Heading highlight="Customers" heading="Saying" />

        <div className="flex justify-end mt-5 py-5 gap-x-3">
          <button className="custom-prev text-2xl text-zinc-800 rounded-lg w-11 h-11 flex justify-center items-center bg-zinc-100 dark:bg-zinc-800 dark:text-white hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer">
            <IoIosArrowBack />
          </button>

          <button className="custom-next text-2xl text-zinc-800 rounded-lg w-11 h-11 flex justify-center items-center bg-zinc-100 dark:bg-zinc-800 dark:text-white hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer">
            <IoIosArrowForward />
          </button>
        </div>

        <Swiper
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
          }}
          modules={[Navigation]}
          className="mySwiper"
        >
          {review.map((item) => {
            return (
              <SwiperSlide
                key={item.id} // ✅ FIXED: Added unique key
                className="bg-zinc-100 rounded-xl p-8 dark:bg-zinc-800"
              >
                <div className="flex gap-5 items-center">
                  <div className="w-16 h-16 rounded-full bg-red-500 outline-2 outline-orange-500 outline-offset-4 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div>
                    <h5 className="text-xl font-bold dark:text-white">
                      {item.name}
                    </h5>

                    <p className="text-zinc-600 dark:text-white">
                      {item.profession}
                    </p>

                    <span className="flex text-yellow-400 mt-3 text-xl gap-1">
                      {Array.from({ length: item.rating }, (_, index) => (
                        <FaStar
                          key={index} // ✅ FIXED: Added key for stars
                        />
                      ))}
                    </span>
                  </div>
                </div>

                <div className="mt-10 min-h-[15vh] text-justify">
                  <p className="text-zinc-600 dark:text-white">{item.para}</p>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;

const review = [
  {
    id: 1,
    name: "Emily Johnson",
    profession: "Food Blogger",
    rating: 3,
    para: "FreshBasket is my go-to store for all grocery needs. Their produce is always fresh, the prices are reasonable, and the delivery service is consistently on time. I love how easy it is to find both everyday essentials and specialty items in one place.",
    image: Customer1,
  },
  {
    id: 2,
    name: "Michael Brown",
    profession: "Chef",
    rating: 5,
    para: "As a professional chef, ingredient quality is extremely important to me. FreshBasket never disappoints with its fresh vegetables, premium fruits, and excellent selection of pantry staples. Their service has helped me save both time and effort every week.",
    image: Customer2,
  },
  {
    id: 3,
    name: "Sophia Williams",
    profession: "Nutritionist",
    rating: 4,
    para: "I recommend FreshBasket to many of my clients because of its wide variety of healthy and organic products. The website is easy to navigate, the ordering process is smooth, and the products always arrive in excellent condition. Their service has helped me save both time.",
    image: Customer3,
  },
  {
    id: 4,
    name: "Daniel Martinez",
    profession: "Restaurant Owner",
    rating: 5,
    para: "Managing a restaurant requires dependable suppliers, and FreshBasket has become one of my trusted choices. Their fresh produce, competitive pricing, and reliable delivery schedule make it easier for me to keep my kitchen stocked at all times.",
    image: Customer4,
  },
  {
    id: 5,
    name: "Olivia Davis",
    profession: "Fitness Trainer",
    rating: 4,
    para: "FreshBasket makes healthy living much more convenient. I regularly order fresh fruits, vegetables, and high-protein snacks for my meal plans. The quality is always impressive, and I appreciate the care they put into packaging every order.",
    image: Customer5,
  },
];
