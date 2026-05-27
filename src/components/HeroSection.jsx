import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import heroImage from "../assets/Pictures/6.jpg";

export default function HeroSection() {
  return (
    <div
      className="relative w-full min-h-screen 
      lg:h-[1200px] bg-cover bg-center bg-no-repeat
       flex flex-col items-center 
       justify-center overflow-hidden"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      {/* dark layer on background */}
      <div className="absolute inset-0 bg-black/40  z-10"></div>

      {/* texts */}
      <div
        className="relative z-20 flex flex-col
       items-center text-center px-4 space-y-6 -mt-5 "
      >
        <motion.h2
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 2, delay: 0.1 }}
          className="text-white text-3xl 
        sm:text-5xl lg:text-6xl font-bold leading-tight"
        >
          مشاور املاک لوکس ایران زمین
        </motion.h2>

        <motion.p
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 2, delay: 0.1 }}
          className="text-white text-lg 
        sm:text-xl lg:text-3xl font-light max-w-3xl"
        >
          با بیش از ۲۵ سال تجربه در زمینه خرید، فروش و اجاره املاک لوکس در
          بهترین مناطق اصفهان و شهرهای بزرگ ایران
        </motion.p>

        {/*button */}
        <Link to="/Cards">
          <motion.button
            initial={{ y: -200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 2,
              delay: 0.1,
              type: "spring",
              stiffness: 200,
              damping: 200,
            }}
            whileHover={{
              scale: 1.2,
              background: "oklch(44.3% 0.11 240.79)",
              borderColor: "white",
            }}
            className="cursor-pointer px-8 py-3 mt-15 mb-5
  bg-transparent 
  text-white 
  border-sky-400
  border-2
  rounded-xl
  border-dashed
  font-bold
  hover:text-white font-bold
  transition-colors 
  focus:outline-none 
  focus:ring-2 focus:ring-white
   focus:ring-offset-2 focus:ring-offset-black
  "
          >
            مشاهده املاک
          </motion.button>
        </Link>
      </div>
    </div>
  );
}
