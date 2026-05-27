import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaFire,
  FaRulerCombined,
  FaBed,
  FaMapMarkerAlt,
  FaArrowLeft,
  FaChevronLeft,
  FaChevronRight,
  FaHome,
} from "react-icons/fa";
import { GiModernCity, GiStarsStack } from "react-icons/gi";

import Image1 from "../assets/Pictures/1.jpg";
import Image2 from "../assets/Pictures/14.jpg";
import Image3 from "../assets/Pictures/25.jfif";
import Image4 from "../assets/Pictures/23.jpg";

const featuredProperties = [
  {
    id: 1,
    image: Image1,
    title: "ویلای لوکس در لواسان",
    price: "۵۰ میلیارد تومان",
    location: "لواسان، تهران",
    area: "۴۵۰ متر",
    rooms: "۵ خوابه",
    badge: "ویژه",
    tag: "hot",
  },
  {
    id: 2,
    image: Image2,
    title: "آپارتمان سعادت‌آباد",
    price: "۱۲ میلیارد تومان",
    location: "سعادت‌آباد، تهران",
    area: "۲۲۰ متر",
    rooms: "۳ خوابه",
    badge: "فوق‌العاده",
    tag: "popular",
  },
  {
    id: 3,
    image: Image3,
    title: "ویلا شهرضا",
    price: "۲۵ میلیارد تومان",
    location: "شهرضا، اصفهان",
    area: "۳۸۰ متر",
    rooms: "۴ خوابه",
    badge: "لوکس",
    tag: "luxury",
  },
  {
    id: 4,
    image: Image4,
    title: "باغ ویلا کاشان",
    price: "۲ میلیارد تومان",
    location: "کاشان، اصفهان",
    area: "۶۰۰ متر",
    rooms: "۶ خوابه",
    badge: "باغی",
    tag: "garden",
  },
];

const getBadgeStyle = (tag) => {
  switch (tag) {
    case "hot":
      return "from-rose-600 to-orange-500 text-white shadow-rose-500/30";
    case "popular":
      return "from-emerald-600 to-teal-500 text-white shadow-emerald-500/30";
    case "luxury":
      return "from-purple-600 to-indigo-500 text-white shadow-purple-500/30";
    case "garden":
      return "from-green-600 to-emerald-500 text-white shadow-green-500/30";
    default:
      return "from-sky-600 to-blue-500 text-white shadow-sky-500/30";
  }
};

export default function HomeCards() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % featuredProperties.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % featuredProperties.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex(
      (prev) =>
        (prev - 1 + featuredProperties.length) % featuredProperties.length,
    );
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
      rotateY: direction > 0 ? -45 : 45,
    }),
    center: {
      x: 0,
      opacity: 1,
      rotateY: 0,
      transition: {
        duration: 0.6,
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    exit: (direction) => ({
      x: direction > 0 ? "-100%" : "100%",
      opacity: 0,
      rotateY: direction > 0 ? 45 : -45,
      transition: { duration: 0.5 },
    }),
  };

  const currentImage = featuredProperties[currentIndex].image;

  return (
    <>
      {/* bg slider */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed inset-0 -z-10"
        style={{
          backgroundImage: `url(${currentImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div
          className="absolute inset-0 backdrop-blur-xl bg-black/50"
          style={{ backdropFilter: "blur(20px)" }}
        />

        <div className="absolute inset-0 bg-gradient-to-br from-sky-900/20 via-transparent to-blue-900/20" />
      </motion.div>

      {/* main content */}
      <div className="relative rtl mx-4 md:mx-6 my-16 select-none z-10">
        {/* title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-500/10 to-blue-500/10 
            backdrop-blur-sm px-6 py-2 rounded-full mb-4"
          >
            <GiStarsStack className="text-sky-500 text-xl" />
            <span className="text-sky-400 text-sm font-medium">املاک ویژه</span>
          </motion.div>

          <div className="flex justify-center items-center gap-3 mb-3">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <GiModernCity className="text-sky-500 text-5xl" />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-black text-white drop-shadow-lg">
              املاک <span className="text-sky-400">آسمان</span>
            </h2>
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              <FaHome className="text-sky-400 text-3xl" />
            </motion.div>
          </div>
          <p className="text-slate-300 text-base max-w-md mx-auto">
            لوکسترین ملک‌ها با قیمت‌های به‌روز و واقعی
          </p>
        </motion.div>

        {/* slider */}
        <div
          className="relative flex items-center 
        justify-center px-12 md:px-16"
        >
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{
              scale: 1.1,
              backgroundColor: "oklch(58.8% 0.158 241.966)",
              color: "#fff",
            }}
            whileTap={{ scale: 0.95 }}
            onClick={prevSlide}
            className="absolute left-0 z-20 bg-white/80 
            backdrop-blur-sm 
            text-sky-600 w-12 h-12 rounded-full flex 
            items-center justify-center 
            shadow-lg hover:shadow-xl transition-all 
            duration-300
            border border-sky-200 hover:border-sky-400"
          >
            <FaChevronLeft className="text-xl" />
          </motion.button>

          <div className="relative w-full max-w-md mx-auto">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="relative rounded-3xl overflow-hidden 
                shadow-2xl shadow-black/50 group"
              >
                <div className="relative h-96 md:h-[450px] overflow-hidden">
                  <img
                    src={featuredProperties[currentIndex].image}
                    alt={featuredProperties[currentIndex].title}
                    className="w-full h-full object-cover transition-transform 
                    duration-700 group-hover:scale-110"
                  />

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 
                  via-black/30 to-transparent"
                  />

                  <div
                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t 
                  from-black/90 to-transparent p-6"
                  >
                    <h3 className="text-white text-xl md:text-2xl font-bold mb-1">
                      {featuredProperties[currentIndex].title}
                    </h3>
                    <p className="text-sky-400 text-xl md:text-2xl font-black mb-2">
                      {featuredProperties[currentIndex].price}
                    </p>
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-4 text-gray-300 text-sm">
                        <span className="flex items-center gap-1">
                          <FaRulerCombined className="text-sky-400" />
                          {featuredProperties[currentIndex].area}
                        </span>
                        <span className="flex items-center gap-1">
                          <FaBed className="text-sky-400" />
                          {featuredProperties[currentIndex].rooms}
                        </span>
                      </div>
                      <span className="flex items-center gap-1 text-gray-300 text-sm">
                        <FaMapMarkerAlt className="text-sky-400" />
                        {featuredProperties[currentIndex].location}
                      </span>
                    </div>
                  </div>
                </div>

                <motion.div
                  initial={{ x: 20, rotate: 15 }}
                  animate={{ x: 0, rotate: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className={`absolute top-4 right-4 bg-gradient-to-r ${getBadgeStyle(
                    featuredProperties[currentIndex].tag,
                  )} font-bold px-4 py-1.5 rounded-full text-xs flex items-center gap-1 shadow-lg backdrop-blur-sm`}
                >
                  <FaFire className="text-orange-200 text-xs" />
                  <span>{featuredProperties[currentIndex].badge}</span>
                </motion.div>

                <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md rounded-full px-3 py-1 text-xs text-white">
                  {String(currentIndex + 1).padStart(2, "0")} /{" "}
                  {String(featuredProperties.length).padStart(2, "0")}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{
              scale: 1.1,
              backgroundColor: "oklch(58.8% 0.158 241.966)",
              color: "#fff",
            }}
            whileTap={{ scale: 0.95 }}
            onClick={nextSlide}
            className="absolute right-0 z-20 bg-white/80 backdrop-blur-sm 
            text-sky-600 w-12 h-12 rounded-full flex items-center justify-center 
            shadow-lg hover:shadow-xl transition-all duration-300
            border border-sky-200 hover:border-sky-400"
          >
            <FaChevronRight className="text-xl" />
          </motion.button>
        </div>

        <div className="flex justify-center gap-3 mt-8">
          {featuredProperties.map((_, idx) => (
            <motion.button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
                setIsAutoPlaying(false);
                setTimeout(() => setIsAutoPlaying(true), 10000);
              }}
              whileHover={{ scale: 1.2 }}
              className={`h-2.5 rounded-full transition-all duration-500 ${
                currentIndex === idx
                  ? "w-8 bg-gradient-to-r from-sky-400 to-blue-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
                  : "w-2.5 bg-white/50 hover:bg-white/70"
              }`}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-8"
        >
          <Link
            to="/Cards"
            className="group inline-flex items-center gap-2 text-sky-300 hover:text-sky-200 
            transition-all duration-300 text-sm font-bold bg-white/10 hover:bg-white/20
            backdrop-blur-sm px-6 py-2.5 rounded-full shadow-md hover:shadow-lg"
          >
            <span>مشاهده همه {featuredProperties.length}+ ملک</span>
            <motion.div
              animate={{ x: [0, -5, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <FaArrowLeft className="text-sm" />
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </>
  );
}
