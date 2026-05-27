import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { GiAchievement, GiHouse } from "react-icons/gi";
import { FaRegSmile } from "react-icons/fa";
import { RiCustomerServiceFill } from "react-icons/ri";

import AboutUsImage from "./AboutUsImage";

// Counter Component
const CountUp = ({ target, suffix, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);

    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, duration]);

  return (
    <div
      className="text-3xl md:text-4xl lg:text-5xl font-black 
      bg-gradient-to-r from-sky-400 to-blue-400 bg-clip-text 
      text-transparent mb-1"
    >
      {count}
      {suffix}
    </div>
  );
};

export default function AboutUs() {
  return (
    <>
      <AboutUsImage />

      {/* About Us Content */}
      <div
        className="relative mx-auto px-4 py-12 sm:py-16
         lg:py-20 w-full min-h-screen 
        bg-gradient-to-br from-slate-800 to-slate-900 rtl"
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2
             bg-gradient-to-r from-sky-500/20 to-blue-500/20 
              text-sky-400 px-5 py-1.5 rounded-full 
              text-sm font-bold mb-6 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span
                className="animate-ping absolute
               inline-flex h-full w-full rounded-full bg-sky-400
                opacity-75"
              ></span>
              <span
                className="relative inline-flex 
              rounded-full h-2 w-2 bg-sky-500"
              ></span>
            </span>
            درباره ما
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl 
            font-bold text-white mb-4"
          >
            چرا{" "}
            <span className="text-sky-400 relative inline-block">
              املاک آسمان
              <svg
                className="absolute -bottom-2 left-0 w-full h-1"
                viewBox="0 0 200 6"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,3 Q50,0 100,3 T200,3"
                  stroke="#0ea5e9"
                  fill="none"
                  strokeWidth="2"
                />
              </svg>
            </span>
            ؟
          </motion.h2>

          {/* Subtitle */}
          <motion.h3
            initial={{ y: -30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-sky-200 mb-8 text-lg sm:text-xl"
          >
            تخصص، اعتماد و موفقیت در دنیای املاک
          </motion.h3>

          {/* Description */}
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-gray-300 leading-relaxed mb-10
             text-sm sm:text-base lg:text-lg"
          >
            مشاور املاک ایران زمین با بیش از{" "}
            <span className="text-sky-400 font-bold">۲۵ سال سابقه درخشان</span>،
            به عنوان یکی از معتبرترین دفاتر مشاوره املاک لوکس در ایران شناخته
            می‌شود. ما با تیمی متشکل از کارشناسان مجرب و متعهد، در زمینه خرید،
            فروش و اجاره املاک لوکس در بهترین مناطق اصفهان و شهرهای بزرگ ایران
            فعالیت می‌کنیم. ماموریت ما ارائه خدمات مشاوره‌ای تخصصی و تضمین شده
            به مشتریان گرامی است. ما به دنبال ایجاد تجربه‌ای بی‌نظیر و رضایت‌بخش
            در فرآیند خرید، فروش یا اجاره ملک برای شما هستیم.
          </motion.p>

          {/* Stats Section - با شمارنده پویا و طراحی مدرن */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 
            gap-4 md:gap-6 mb-16"
          >
            {[
              {
                target: 25,
                suffix: "+",
                label: "سال تجربه",
                icon: <GiAchievement className="text-3xl" />,
              },
              {
                target: 1000,
                suffix: "+",
                label: "مشتری راضی",
                icon: <FaRegSmile className="text-3xl" />,
              },
              {
                target: 500,
                suffix: "+",
                label: "ملک فروخته",
                icon: <GiHouse className="text-3xl" />,
              },
              {
                target: 100,
                suffix: "%",
                label: "رضایت مشتری",
                icon: <RiCustomerServiceFill className="text-3xl" />,
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0.8, opacity: 0, rotateY: 30 }}
                whileInView={{ scale: 1, opacity: 1, rotateY: 0 }}
                transition={{
                  delay: index * 0.12,
                  type: "spring",
                  stiffness: 250,
                  damping: 20,
                }}
                whileHover={{
                  y: -10,
                  transition: { type: "spring", stiffness: 400 },
                }}
                className="relative group"
              >
                {/* hover part */}
                <div
                  className="absolute -inset-0.5 bg-gradient-to-r 
                  from-sky-500/0 via-sky-500/40 to-sky-500/0 
                  rounded-2xl blur-xl opacity-0 group-hover:opacity-100 
                  transition-all duration-500"
                />

                {/* mainCards */}
                <div
                  className="relative bg-gradient-to-br from-slate-800/90
                   to-slate-900/90 
                  backdrop-blur-sm rounded-2xl p-5 text-center
                  border border-sky-500/20 group-hover:border-sky-500/50 
                  transition-all duration-400 shadow-lg 
                  group-hover:shadow-2xl group-hover:shadow-sky-500/20
                  overflow-hidden"
                >
                  {/* movement Effects */}
                  <div
                    className="absolute -top-32 -right-32 
                    w-48 h-48 bg-sky-500/5 rounded-full blur-2xl 
                    group-hover:scale-150 transition-all duration-700"
                  />
                  <div
                    className="absolute -bottom-32 -left-32
                     w-48 h-48 bg-blue-500/5 rounded-full blur-2xl 
                    group-hover:scale-150 transition-all 
                    duration-700 delay-100"
                  />

                  {/* circle Icons */}
                  <div className="relative">
                    <div
                      className="absolute inset-0
                       bg-gradient-to-r from-sky-500 to-blue-500 
                      rounded-full blur-md opacity-0 
                      group-hover:opacity-60 transition-all duration-300"
                    />
                    <div
                      className="relative w-16 h-16
                       mx-auto mb-4 bg-gradient-to-br 
                       from-slate-700 to-slate-800 
                      rounded-full flex items-center 
                      justify-center
                      group-hover:scale-110 
                      group-hover:from-sky-500 group-hover:to-blue-500 
                      transition-all duration-400 shadow-md 
                      group-hover:shadow-lg"
                    >
                      <div
                        className="text-sky-400 
                      group-hover:text-white transition-all 
                      duration-300 text-2xl"
                      >
                        {stat.icon}
                      </div>
                    </div>
                  </div>

                  {/* counter */}
                  <CountUp
                    target={stat.target}
                    suffix={stat.suffix}
                    duration={2000}
                  />

                  {/* underline lines */}
                  <div
                    className="w-10 h-0.5 bg-gradient-to-r 
                    from-sky-500/50 to-transparent 
                    mx-auto mb-3 rounded-full group-hover:w-16 
                    transition-all duration-300"
                  />

                  {/* text */}
                  <div
                    className="text-xs md:text-sm text-gray-300 
                  font-medium tracking-wide"
                  >
                    {stat.label}
                  </div>

                  {/* underline lines */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-0.5
                    bg-gradient-to-r from-sky-500 to-blue-500 
                    scale-x-0 group-hover:scale-x-100 transition-transform 
                    duration-500 origin-left"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Button */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <NavLink to="/ContactUs" className="relative group inline-block">
              <span className="absolute inset-0 bg-gradient-to-r from-sky-600 to-sky-400 rounded-full blur-lg opacity-50 group-hover:opacity-80 transition-opacity"></span>
              <span className="relative bg-gradient-to-r from-sky-600 to-sky-400 text-white px-8 py-3.5 rounded-full font-bold text-lg inline-flex items-center gap-2 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                تماس با ما
              </span>
            </NavLink>
          </motion.div>
        </div>
      </div>
    </>
  );
}
