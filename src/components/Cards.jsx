import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaHeart,
  FaRegHeart,
  FaMapMarkerAlt,
  FaBed,
  FaBath,
  FaRulerCombined,
  FaShareAlt,
} from "react-icons/fa";

export default function Card({
  image,
  title,
  price,
  location,
  index = 0,
  beds = 3,
  baths = 2,
  area = 120,
}) {
  const [liked, setLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const toggleLiked = (e) => {
    e.stopPropagation();
    setLiked(!liked);
  };

  // FormatPrice
  const formatPrice = (price) => {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative"
    >
      <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 max-w-sm mx-auto">
        {/* Images */}
        <div className="relative h-56 overflow-hidden">
          <motion.img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.4 }}
          />

          {/* Lable */}
          <div className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
            ویژه
          </div>

          {/* Like Btn */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggleLiked}
            className="absolute top-3 right-3 
            bg-white/90 backdrop-blur-sm rounded-full p-2 
            shadow-md hover:shadow-lg transition-all"
          >
            {liked ? (
              <FaHeart className="text-rose-500 text-lg" />
            ) : (
              <FaRegHeart className="text-slate-600 text-lg" />
            )}
          </motion.button>

          {/* دکمه اشتراک‌گذاری */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="absolute bottom-3 right-3 
            bg-white/90 backdrop-blur-sm rounded-full p-2 
            shadow-md opacity-0 group-hover:opacity-100 
            transition-all duration-300"
          >
            <FaShareAlt className="text-slate-600 text-sm" />
          </motion.button>
        </div>

        {/* Main Details */}
        <div className="p-4">
          {/* Title */}
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1 line-clamp-1">
            {title}
          </h3>
          <div className="flex items-center gap-1 text-slate-500 text-sm mb-3">
            <FaMapMarkerAlt className="text-sky-500 text-xs" />
            <span className="line-clamp-1">{location}</span>
          </div>

          {/* HomeDetails*/}
          <div className="flex justify-between items-center border-y border-slate-100 dark:border-slate-700 py-3 mb-3">
            <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300 text-sm">
              <FaBed className="text-sky-500" />
              <span>{beds} خوابه</span>
            </div>
            <div className="w-px h-4 bg-slate-200 dark:bg-slate-700" />
            <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300 text-sm">
              <FaBath className="text-sky-500" />
              <span>{baths} سرویس</span>
            </div>
            <div className="w-px h-4 bg-slate-200 dark:bg-slate-700" />
            <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300 text-sm">
              <FaRulerCombined className="text-sky-500" />
              <span>{area} متر</span>
            </div>
          </div>

          {/* btn+(Price) */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xl font-black text-slate-800 dark:text-white">
                {formatPrice(price)}
              </span>
              <span className="text-xs text-slate-400 mr-1">تومان</span>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
            >
              مشاهده
            </motion.button>
          </div>
        </div>
        {/* 
        <motion.div
          className="absolute bottom-0 left-0 right-0 
          h-1 bg-gradient-to-r from-sky-400 to-blue-500"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        /> */}
      </div>
    </motion.div>
  );
}
