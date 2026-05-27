import React from "react";
import { motion } from "framer-motion";
import {
  FaChartLine,
  FaGavel,
  FaHammer,
  FaSearchLocation,
  FaHandshake,
  FaCalendarCheck,
} from "react-icons/fa";

const services = [
  {
    title: "مشاوره اختصاصی خرید ملک",
    icon: <FaChartLine />,
    desc: "ارائه تحلیل‌های بازار، پیش‌بینی روندها، و معرفی فرصت‌های سرمایه‌گذاری با بازده بالا.",
    tips: "✓ کاهش ریسک سرمایه‌گذاری و افزایش سودآوری",
  },
  {
    title: "پشتیبانی فروش ملک",
    icon: <FaSearchLocation />,
    desc: "ارزیابی دقیق ملک شما، بازاریابی حرفه‌ای و پیدا کردن بهترین خریدار در کوتاه‌ترین زمان ممکن.",
    tips: "✓ تصمیم‌گیری بهتر با اطلاعات دقیق",
  },
  {
    title: "خدمات مدیریت اجاره ملک",
    icon: <FaHandshake />,
    desc: "هماهنگی بازدیدهای زمان‌بندی شده و مدیریت قرارداد اجاره، وصول اجاره‌بها و رسیدگی به امور ملک در طول دوره اجاره.",
    tips: "✓ افزایش ارزش و جذابیت ملک شما",
  },
];

export default function TasksPart() {
  return (
    <section
      className="bg-sky-50 py-16 px-6 
      bg-gradient-to-br from-sky-700 via-slate-800
      to-slate-900 overflow-hidden 
      shadow-[0_0_40px_rgba(56,189,248,0.25)]
      backdrop-blur-xl border border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        {/* عنوان */}
        <motion.h2
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center text-sky-100 mb-10"
        >
          خدمات ویژه ما
        </motion.h2>

        {/* توضیحات */}
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mb-10 text-blue-200 text-lg"
        >
          ما در ایران زمین با تیمی متخصص و با تجربه، طیف گسترده‌ای از خدمات
          املاک را به شما ارائه می‌دهیم.
        </motion.p>

        {/* کارت‌ها */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((item, index) => (
            <motion.div
              key={index}
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.5,
                delay: index * 0.15, // ✅ هر کارت 0.15 ثانیه بعد میاد
                type: "spring",
                stiffness: 300,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: { duration: 0.2 },
              }}
              className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl 
                shadow-lg shadow-blue-500/50 
                hover:shadow-2xl transition-all 
                duration-300 border border-sky-300
                group cursor-pointer"
            >
              <div
                className="text-sky-400 text-4xl mb-6 group-hover:scale-110 
                transition-transform duration-300"
              >
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>
              {item.tips && (
                <div className="mt-4 text-cyan-700 font-semibold text-sm bg-cyan-50 p-2 rounded-lg">
                  💡 {item.tips}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
