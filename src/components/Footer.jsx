import React from "react";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowUp,
  FaInstagram,
  FaLinkedin,
  FaTelegram,
} from "react-icons/fa";

export default function Footer() {
  // اسکرول به بالای صفحه
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-slate-300 pt-16 pb-8 border-t border-sky-500/20 overflow-hidden">
      {/* افکت پس‌زمینه تزئینی */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* بخش اول: برند و توضیحات */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold bg-gradient-to-r from-sky-400 to-blue-400 bg-clip-text text-transparent mb-4">
              Noman
            </h2>
            <p className="text-sm leading-relaxed text-slate-400">
              طراحی شده با دقت برای تجربه کاربری بهتر در سال ۲۰۲۶. ما به کیفیت و
              زیبایی در کنار عملکرد اهمیت می‌دهیم.
            </p>

            {/* آیکون‌های شبکه‌های اجتماعی */}
            <div className="flex gap-4 mt-6">
              {[
                {
                  icon: <FaInstagram />,
                  href: "#",
                  color: "hover:bg-pink-500",
                },
                { icon: <FaLinkedin />, href: "#", color: "hover:bg-blue-500" },
                { icon: <FaTelegram />, href: "#", color: "hover:bg-sky-500" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className={`w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:text-white ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* FooterMenu */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-sky-400 mb-6 relative inline-block">
              دسترسی سریع
              <div className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-sky-500 to-transparent rounded-full" />
            </h3>
            <ul className="space-y-3">
              {[
                { name: "خانه", href: "/" },
                { name: "گالری", href: "/Cards" },
                { name: "تماس با ما", href: "/contact" },
                { name: "درباره ما", href: "/about" },
              ].map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="hover:text-sky-400 transition-all duration-300 flex items-center gap-2 group"
                  >
                    <span className="text-sky-500 group-hover:translate-x-1 transition-transform duration-300">
                      ›
                    </span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300 block">
                      {item.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ContactUs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-sky-400 mb-6 relative inline-block">
              تماس با ما
              <div className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-sky-500 to-transparent rounded-full" />
            </h3>
            <div className="space-y-4">
              <div className="bg-slate-800/50 backdrop-blur-sm p-4 rounded-xl border border-slate-700 hover:border-sky-500/50 transition-all duration-300">
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-sky-400 mt-1 flex-shrink-0" />
                  <p className="text-sm text-slate-300">
                    تهران، خیابان ولیعصر، برج نوآوری، واحد ۲۰۲۶
                  </p>
                </div>
              </div>

              {/* ContactUs */}
              <div className="flex items-center gap-3 text-sm text-slate-400 hover:text-slate-300 transition-colors">
                <FaPhoneAlt className="text-sky-400" />
                <span dir="ltr">۰۲۱-۲۲۳۳۴۴۵۵</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-400 hover:text-slate-300 transition-colors">
                <FaEnvelope className="text-sky-400" />
                <span dir="ltr">info@noman.com</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Return Btn */}
        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-sky-600 hover:bg-sky-500 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-50"
        >
          <FaArrowUp />
        </motion.button>

        {/* CopyRight */}
        <div
          className="text-center mt-12 pt-8 
        border-t border-slate-800 text-xs text-slate-500"
        >
          <p>
            © ۲۰۲۶ تمامی حقوق محفوظ است. | طراحی شده توسط تیم حرفه ای{" "}
            <span>Noman</span> برای تجربه بهتر
          </p>
        </div>
      </div>
    </footer>
  );
}
