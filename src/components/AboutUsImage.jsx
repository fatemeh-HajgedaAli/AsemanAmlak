import React from "react";
import menImage from "../assets/Pictures/men.jpg";

export default function AboutUsImage() {
  return (
    <div
      className="relative w-full h-[60vh] sm:h-[70vh]
       lg:h-[80vh] overflow-hidden"
    >
      {/* تصویر */}
      <div
        className="absolute inset-0 flex items-center
         justify-center bg-white"
      >
        <img
          src={menImage}
          alt="menImage"
          className="w-full h-full object-contain
             object-center"
        />
      </div>

      {/* گرادیان */}
      <div
        className="absolute inset-0 
        bg-gradient-to-t from-black/100 via-sky-900/50 to-transparent"
      ></div>

      {/* متن اصلی */}
      <div
        className="absolute bottom-0 
        left-0 right-0 text-center pb-12 px-4"
      >
        <h1
          className="text-3xl sm:text-6xl 
          lg:text-6xl font-bold text-white mb-3"
        >
          املاک <span className="text-sky-400">آسمان </span>
        </h1>
        <p
          className="text-base sm:text-lg 
          lg:text-xl text-gray-200 font-light"
        >
          ما با افتخار، بیش از یک دهه در زمینه مشاوره و معاملات املاک لوکس
          فعالیت داشته‌ایم
        </p>
      </div>

      {/*  (Experience Badge)  */}
      <div
        className="absolute top-[5%] right-[6%] z-20
          border-r-[6px] border-sky-600 pr-3"
      >
        <p
          className="text-sky-500 font-black text-4xl 
        md:text-5xl"
        >
          ۱۵+
        </p>
        <p className="text-sky-900 text-xs tracking-wider">سال سابقه درخشان</p>
      </div>
    </div>
  );
}
