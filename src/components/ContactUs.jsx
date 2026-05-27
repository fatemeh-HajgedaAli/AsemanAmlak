import React from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaArrowDown,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function ContactUs() {
  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div
      className="relative w-full min-h-screen
     bg-gradient-to-br from-slate-900
     via-slate-800 to-slate-900 py-24 px-6 rtl overflow-hidden"
    >
      {/* Animated Background Circles */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        />
      </div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16 text-white relative z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-block"
        >
          <FaArrowDown className="text-slate-500 text-2xl mb-4 mx-auto" />
        </motion.div>
        <h1
          className="text-4xl md:text-6xl font-bold p-2 
        bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent"
        >
          تماس با ما
        </h1>
        <p className="text-slate-400 max-w-xl mx-auto text-lg">
          آماده پاسخگویی به سوالات و همکاری با شما عزیزان هستیم.
        </p>
      </motion.div>

      {/* Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10"
      >
        {[
          {
            icon: <FaMapMarkerAlt />,
            title: "آدرس",
            color: "from-sky-500 to-blue-500",
            bgHover: "hover:shadow-sky-500/20",
            text: (
              <>
                اصفهان، جلفا <br />
                کلیسا وانک
              </>
            ),
          },
          {
            icon: <FaPhoneAlt />,
            title: "تلفن تماس",
            color: "from-emerald-400 to-green-500",
            bgHover: "hover:shadow-emerald-500/20",
            text: (
              <>
                <span dir="ltr" className="inline-block">
                  ۰۲۱-۲۲۳۳۴۴۵۵
                </span>{" "}
                <br />
                <span dir="ltr" className="inline-block">
                  ۰۹۱۳۳۳۳۳۳۳۳
                </span>
              </>
            ),
          },
          {
            icon: <FaEnvelope />,
            title: "ایمیل",
            color: "from-yellow-400 to-orange-500",
            bgHover: "hover:shadow-yellow-500/20",
            text: (
              <>
                <span dir="ltr" className="text-sm">
                  info@iran-zamin.com
                </span>{" "}
                <br />
                <span dir="ltr" className="text-sm">
                  sales@iran-zamin.com
                </span>
              </>
            ),
          },
          {
            icon: <FaClock />,
            title: "ساعات کاری",
            color: "from-pink-400 to-purple-500",
            bgHover: "hover:shadow-pink-500/20",
            text: (
              <>
                شنبه تا چهارشنبه: ۸:۳۰ تا ۱۷:۳۰ <br />
                پنجشنبه: ۸:۳۰ تا ۱۳:۰۰
              </>
            ),
          },
        ].map((card, index) => (
          <motion.div
            key={index}
            variants={item}
            whileHover={{ scale: 1.05 }}
            className={`relative group 
            bg-slate-800/60 backdrop-blur-md 
            border border-slate-700 p-6 rounded-2xl 
            shadow-xl overflow-hidden transition-all duration-300
            hover:-translate-y-2 ${card.bgHover} hover:shadow-2xl
            cursor-pointer`}
          >
            {/* Animated Border Gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-r ${card.color} opacity-0 group-hover:opacity-20 transition duration-500`}
            />

            {/* bottom lines */}
            <div
              className={`absolute bottom-0 left-0 w-0 group-hover:w-full h-1 bg-gradient-to-r ${card.color} opacity-70 group-hover:opacity-100 transition-all duration-500`}
            />

            {/* icons with pulse animation */}
            <motion.div
              whileHover={{ rotate: 360, scale: 1.2 }}
              transition={{ duration: 0.5 }}
              className="text-4xl mb-4 
            text-white group-hover:scale-110 transition"
            >
              {card.icon}
            </motion.div>

            {/* title */}
            <h3 className="text-xl font-semibold text-white mb-3">
              {card.title}
            </h3>

            {/* text */}
            <p className="text-slate-300 text-sm leading-7 text-left">
              {card.text}
            </p>

            {/* decorative dot */}
            <div
              className={`absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-r ${card.color} rounded-full opacity-0 group-hover:opacity-20 transition duration-500`}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Footer Note */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center mt-20 text-slate-500 text-sm relative z-10"
      >
        <p>⏰ پاسخگویی در ساعات کاری: حداکثر ۲۴ ساعت</p>
      </motion.div>
    </div>
  );
}
