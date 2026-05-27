// Noman PopUp Components

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import NomanLog from "../../assets/Pictures/NomanLogo.png";

export default function Noman() {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsVisible(false);
      setIsClosing(false);
    }, 200);
  };

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
    >
      {/* click For close */}
      <div className="absolute inset-0" onClick={handleClose} />

      <div
        className={`
          relative bg-gradient-to-br from-slate-900 via-slate-800
           to-slate-900 rounded-3xl p-8 max-w-md w-[90%] border
            border-green-500/60
           shadow-[0_0_60px_rgba(34,197,94,0.35)]
          rtl
          transition-all duration-200
          ${isClosing ? "scale-95 opacity-0" : "scale-100 opacity-100"}
        `}
      >
        {/* top line */}
        <div className="absolute -top-3 right-6 left-6">
          <div className="h-1 rounded-full bg-slate-700 overflow-hidden">
            <div
              className="h-full w-3/4 bg-gradient-to-r 
            from-green-400 via-orange-500 to-rose-500 
            animate-pulse"
            />
          </div>
        </div>

        {/* close btn */}
        <button
          onClick={handleClose}
          className="absolute top-4 left-4 text-gray-400 
          hover:text-green-400 transition-colors text-2xl"
        >
          ✕
        </button>

        {/* Noman Logo */}
        <div className="flex flex-col items-center mb-4">
          <div
            className="w-14 h-14 rounded-2xl 
          bg-green-500/10 border border-green-400/60 
          flex items-center justify-center shadow-inner 
          shadow-green-500/40"
          >
            <img src={NomanLog} alt="Noman Logo" />
          </div>
          <div className="text-green-500 text-sm mt-2 tracking-wide">
            شرکت توسعه وب <span className="font-bold">نومن</span>
          </div>
        </div>

        {/* main title */}
        <h2 className="text-green-400 text-center font-extrabold text-2xl mb-2">
          سایت اختصاصی املاک داشته باشید!
        </h2>

        {/* context */}
        <p className="text-gray-300 text-center text-sm mb-4 leading-relaxed">
          طراحی و پیاده‌سازی وب‌سایت‌های حرفه‌ای برای{" "}
          <span className="text-green-300 font-semibold">
            مشاوران املاک لوکس
          </span>{" "}
          با تمرکز بر برند شخصی و فروش بیشتر.
        </p>

        {/* special text */}
        <div className="bg-green-500/10 border-r-4 border-green-500 p-3 rounded-lg mb-5 text-center">
          <span className="text-gray-200 text-sm">🎉 پیشنهاد ویژه امروز:</span>
          <strong className="text-green-400 block text-base mt-1">
            ۲۰٪ تخفیف طراحی سایت + میزبانی رایگان ۱ ساله
          </strong>
          <span className="text-xs text-green-200/80 mt-1 block">
            فقط برای ثبت‌نام‌های امروز مشاوران املاک
          </span>
        </div>

        {/* advices */}
        <ul className="text-xs text-gray-300 space-y-1 mb-5">
          <li className="flex items-center gap-2">
            <span className="text-emerald-400">✓</span>
            <span>طراحی اختصاصی مطابق برند شخصی شما</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="text-emerald-400">✓</span>
            <span>نمایش حرفه‌ای فایل‌های لوکس و VIP</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="text-emerald-400">✓</span>
            <span>پشتیبانی کامل فنی و محتوایی</span>
          </li>
        </ul>

        {/* btn */}
        <div className="flex gap-3 justify-center">
          <a
            href="https://your-noman-site.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-400 hover:bg-green-300 text-slate-900 px-5 py-2.5 rounded-full font-bold transition-all hover:scale-105 shadow-md shadow-green-500/40 text-sm"
          >
            مشاهده نمونه کارها
          </a>
          <button
            onClick={handleClose}
            className="border border-gray-500 text-gray-100 px-5 py-2.5 rounded-full font-semibold hover:bg-white/5 transition-all text-sm"
          >
            بعداً یادآوری کن
          </button>
        </div>

        {/* small tips */}
        <p className="text-[10px] text-gray-500 text-center mt-3">
          این پنجره بعد از هر بار بارگذاری صفحه، فقط یک‌بار نمایش داده می‌شود.
        </p>
      </div>
    </motion.div>
  );
}
