import React, { useState, useMemo, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import Card from "../Cards";
import {
  FaBuilding,
  FaCity,
  FaHome,
  FaFilter,
  FaTimes,
  FaSearch,
  FaArrowDown,
} from "react-icons/fa";

import Image1 from "../../assets/Pictures/21.jpg";
import Image2 from "../../assets/Pictures/18.jpg";
import Image3 from "../../assets/Pictures/19.jpg";
import Image4 from "../../assets/Pictures/17.jfif";
import Image5 from "../../assets/Pictures/4.jpg";
import Image6 from "../../assets/Pictures/22.jpg";
import Image7 from "../../assets/Pictures/24.jfif";
import Image8 from "../../assets/Pictures/23.jpg";
import Image9 from "../../assets/Pictures/25.jfif";
import Image10 from "../../assets/Pictures/26.jfif";
import Image11 from "../../assets/Pictures/27.jfif";

// locationsData
const locationData = {
  اصفهان: ["شهرضا", "اصفهان", "کاشان", "نایین", "سمیرم", "نجف‌آباد", "لردگان"],
  تهران: ["لواسان", "سعادت‌آباد", "تجریش", "پونک", "شهرری"],
  فارس: ["شیراز", "مرودشت", "جهرم", "کازرون"],
};

const properties = [
  {
    id: 1,
    image: Image1,
    title: "ویلای لوکس در لواسان",
    price: "۵۰,۰۰۰,۰۰۰,۰۰۰",
    location: "لواسان، تهران",
    province: "تهران",
    city: "لواسان",
    beds: 5,
    baths: 4,
    area: 450,
    isSpecial: true,
  },
  {
    id: 2,
    image: Image2,
    title: "آپارتمان مدرن در سعادت‌آباد",
    price: "۱۲,۰۰۰,۰۰۰,۰۰۰",
    location: "سعادت‌آباد، تهران",
    province: "تهران",
    city: "سعادت‌آباد",
    beds: 3,
    baths: 2,
    area: 220,
    isSpecial: false,
  },
  {
    id: 3,
    image: Image3,
    title: "ویلا کوچک ساده",
    price: "۲۵,۰۰۰,۰۰۰,۰۰۰",
    location: "شهرضا، اصفهان",
    province: "اصفهان",
    city: "شهرضا",
    beds: 4,
    baths: 3,
    area: 380,
    isSpecial: true,
  },
  {
    id: 4,
    image: Image4,
    title: "ویلا کوچک ساده در کاشان",
    price: "۲,۰۰۰,۰۰۰,۰۰۰",
    location: "کاشان، اصفهان",
    province: "اصفهان",
    city: "کاشان",
    beds: 6,
    baths: 4,
    area: 600,
    isSpecial: false,
  },
  {
    id: 5,
    image: Image5,
    title: "منزل در نایین",
    price: "۵,۰۰۰,۰۰۰,۰۰۰",
    location: "نایین، اصفهان",
    province: "اصفهان",
    city: "نایین",
    beds: 3,
    baths: 2,
    area: 180,
    isSpecial: false,
  },
  {
    id: 6,
    image: Image6,
    title: "منزل تاریخی در شهرضا",
    price: "۵,۰۰۰,۰۰۰,۰۰۰",
    location: "شهرضا، اصفهان",
    province: "اصفهان",
    city: "شهرضا",
    beds: 4,
    baths: 3,
    area: 250,
    isSpecial: true,
  },
  {
    id: 7,
    image: Image7,
    title: "ویلا",
    price: "۵,۰۰۰,۰۰۰,۰۰۰",
    location: "شهرضا، اصفهان",
    province: "اصفهان",
    city: "شهرضا",
    beds: 3,
    baths: 2,
    area: 200,
    isSpecial: false,
  },
  {
    id: 8,
    image: Image8,
    title: "ویلا ساده",
    price: "۵,۰۰۰,۰۰۰,۰۰۰",
    location: "سمیرم، اصفهان",
    province: "اصفهان",
    city: "سمیرم",
    beds: 3,
    baths: 2,
    area: 150,
    isSpecial: false,
  },
  {
    id: 9,
    image: Image9,
    title: "ویلا ساده",
    price: "۵,۰۰۰,۰۰۰,۰۰۰",
    location: "سعادت آباد، تهران",
    province: "تهران",
    city: "سعادت آباد",
    beds: 3,
    baths: 2,
    area: 180,
    isSpecial: false,
  },
  {
    id: 10,
    image: Image10,
    title: "ویلا ساده",
    price: "۵,۰۰۰,۰۰۰,۰۰۰",
    location: "پونک، تهران",
    province: "تهران",
    city: "پونک",
    beds: 3,
    baths: 2,
    area: 160,
    isSpecial: false,
  },
  {
    id: 11,
    image: Image11,
    title: "ویلای لوکس در لواسان",
    price: "۵۰,۰۰۰,۰۰۰,۰۰۰",
    location: "لواسان، تهران",
    province: "تهران",
    city: "لواسان",
    beds: 6,
    baths: 5,
    area: 550,
    isSpecial: true,
  },
];

// کامپوننت جداکننده خانه
const HouseDividerSVG = () => (
  <svg
    viewBox="0 0 1440 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
    className="w-full h-auto"
  >
    <path
      d="M0,80 L1440,80 L1440,0 C1440,0 1380,30 1320,30 C1260,30 1200,0 1140,0 C1080,0 1020,30 960,30 C900,30 840,0 780,0 C720,0 660,30 600,30 C540,30 480,0 420,0 C360,0 300,30 240,30 C180,30 120,0 60,0 C30,0 15,10 0,20 L0,80 Z"
      fill="url(#houseGradient)"
    />
    <defs>
      <linearGradient id="houseGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1e293b" stopOpacity="0" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="1" />
      </linearGradient>
    </defs>
  </svg>
);

export default function PropertyList() {
  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.3]);
  const headerScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const availableCities = selectedProvince
    ? locationData[selectedProvince] || []
    : [];

  const filteredProperties = useMemo(() => {
    return properties.filter((item) => {
      const matchesSearch =
        item.title.includes(searchTerm) || item.location.includes(searchTerm);

      let matchesLocation = true;
      if (selectedProvince && !selectedCity) {
        matchesLocation = item.province === selectedProvince;
      } else if (selectedProvince && selectedCity) {
        matchesLocation =
          item.province === selectedProvince && item.city === selectedCity;
      }

      return matchesSearch && matchesLocation;
    });
  }, [selectedProvince, selectedCity, searchTerm]);

  const handleProvinceChange = (e) => {
    setSelectedProvince(e.target.value);
    setSelectedCity("");
  };

  const handleReset = () => {
    setSelectedProvince("");
    setSelectedCity("");
    setSearchTerm("");
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
    >
      {/* Header Section */}
      <motion.div
        style={{ opacity: headerOpacity, scale: headerScale }}
        className="relative bg-gradient-to-l from-sky-700 via-blue-800 to-indigo-600 text-white overflow-hidden"
      >
        {/* Animated Background Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 0.5, 0], scale: [0, 1, 0] }}
              transition={{
                duration: 3,
                delay: i * 0.2,
                repeat: Infinity,
                repeatDelay: Math.random() * 2,
              }}
              className="absolute bg-white/20 rounded-full"
              style={{
                width: Math.random() * 80 + 20,
                height: Math.random() * 80 + 20,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center px-4 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ y: -10, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="inline-block mb-6"
            >
              <div className="bg-white/10 backdrop-blur-xl rounded-full p-4">
                <FaBuilding className="text-6xl text-sky-300" />
              </div>
            </motion.div>

            <motion.h1
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 bg-gradient-to-r from-white via-sky-200 to-blue-200 bg-clip-text text-transparent"
            >
              لیست املاک
            </motion.h1>

            <p className="text-sky-500 text-lg md:text-2xl max-w-2xl mx-auto mb-8">
              بهترین ملک‌های لوکس ایران را اینجا پیدا کنید.
            </p>

            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="cursor-pointer"
              onClick={() => window.scrollTo({ top: 700, behavior: "smooth" })}
            >
              <div className="bg-white/10 backdrop-blur-xl rounded-full p-3 w-12 h-12 mx-auto">
                <FaArrowDown className="text-sky-300 text-xl" />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* House Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <HouseDividerSVG />
          </motion.div>
        </div>
      </motion.div>

      {/* Search Section (Sticky) */}
      <div className="sticky top-20 z-30 bg-slate-900/95 backdrop-blur-xl py-4 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4">
          <div className="relative group">
            <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-sky-400 transition-colors" />
            <input
              type="text"
              placeholder="جستجوی ملک بر اساس عنوان یا موقعیت..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-4 pr-12 bg-slate-800/50 border border-slate-600 rounded-xl 
                focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent
                text-white placeholder-slate-400 transition-all duration-300"
            />
            {searchTerm && (
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                onClick={() => setSearchTerm("")}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
              >
                <FaTimes />
              </motion.button>
            )}
          </div>

          {/* Results Counter */}
          <div className="mt-3 pt-3 border-t border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-3 text-slate-400">
              <div className="bg-sky-500/20 rounded-full p-2">
                <FaHome className="text-sky-400" />
              </div>
              <span className="text-sm">
                <span className="font-bold text-sky-400 text-xl ml-1">
                  {filteredProperties.length}
                </span>
                ملک یافت شد
              </span>
            </div>
            {(selectedProvince || selectedCity) && (
              <div className="text-xs text-slate-500 bg-slate-800/50 rounded-full px-3 py-1">
                {selectedProvince && `📍 ${selectedProvince}`}
                {selectedCity && ` › ${selectedCity}`}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* دکمه فیلتر شناور (FAB) */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5 }}
        onClick={() => setIsFilterOpen(!isFilterOpen)}
        className={`fixed bottom-6 left-6 z-50 bg-gradient-to-r from-sky-500 to-blue-500 
          text-white rounded-full shadow-2xl hover:shadow-xl transition-all duration-300
          flex items-center justify-center
          ${scrolled ? "w-12 h-12" : "w-14 h-14"}`}
      >
        <FaFilter
          className={`text-xl transition-all duration-300 ${isFilterOpen ? "rotate-180" : ""}`}
        />
      </motion.button>

      {/* پنل فیلتر شناور */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 left-6 z-50 w-80 bg-slate-800/95 backdrop-blur-xl 
              rounded-2xl shadow-2xl border border-white/20 p-4"
          >
            <div className="flex flex-col gap-4">
              {/* انتخاب استان */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  <FaBuilding className="inline ml-2 text-sky-400" />
                  انتخاب استان
                </label>
                <select
                  value={selectedProvince}
                  onChange={handleProvinceChange}
                  className="w-full p-3 bg-slate-700/50 border border-slate-600 rounded-xl 
                    focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent
                    text-white cursor-pointer transition-all duration-300"
                >
                  <option value="">همه استان‌ها</option>
                  {Object.keys(locationData).map((province) => (
                    <option key={province} value={province}>
                      {province}
                    </option>
                  ))}
                </select>
              </div>

              {/* انتخاب شهر */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  <FaCity className="inline ml-2 text-sky-400" />
                  انتخاب شهر
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  disabled={!selectedProvince}
                  className={`w-full p-3 bg-slate-700/50 border border-slate-600 rounded-xl 
                    focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent
                    text-white transition-all duration-300 ${
                      !selectedProvince
                        ? "opacity-50 cursor-not-allowed"
                        : "cursor-pointer hover:bg-slate-800"
                    }`}
                >
                  <option value="">همه شهرها</option>
                  {availableCities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              {/* دکمه حذف فیلترها */}
              {(selectedProvince || selectedCity) && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={handleReset}
                  className="px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-500 
                    hover:from-rose-600 hover:to-pink-600 text-white rounded-xl 
                    font-bold transition-all duration-300 text-sm"
                >
                  حذف فیلترها
                </motion.button>
              )}

              {/* دکمه بستن */}
              <button
                onClick={() => setIsFilterOpen(false)}
                className="text-slate-400 hover:text-white text-sm transition-colors"
              >
                بستن
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          {filteredProperties.length > 0 ? (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProperties.map((item, idx) => (
                <Card
                  key={item.id}
                  image={item.image}
                  title={item.title}
                  price={item.price}
                  location={item.location}
                  beds={item.beds}
                  baths={item.baths}
                  area={item.area}
                  isSpecial={item.isSpecial}
                  index={idx}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center py-32"
            >
              <motion.div
                animate={{
                  rotate: [0, -10, 10, -10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-slate-800 to-slate-700 rounded-full mb-8 shadow-2xl"
              >
                <FaHome className="text-6xl text-slate-500" />
              </motion.div>
              <h3 className="text-4xl font-bold text-slate-300 mb-4">
                ملکی یافت نشد
              </h3>
              <p className="text-slate-500 text-lg">
                لطفاً فیلترهای دیگری را امتحان کنید
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
