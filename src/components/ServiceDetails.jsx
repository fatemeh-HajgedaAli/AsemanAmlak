import React from "react";
import { useParams } from "react-router-dom";

const services = [
  {
    slug: "buy-consulting",
    title: "مشاوره اختصاصی خرید ملک",
    desc: "ارائه تحلیل‌های بازار، پیش‌بینی روندها، و معرفی فرصت‌های سرمایه‌گذاری با بازده بالا.",
    tips: "کاهش ریسک سرمایه‌گذاری و افزایش سودآوری",
    // --- جزئیات جدید ---
    features: ["تحلیل سند", "بررسی حقوقی کامل", "مشاوره مالیاتی"],
    steps: [
      "جلسه مشاوره اولیه (رایگان)",
      "شناسایی نیازها و بودجه",
      "پیشنهاد گزینه‌های موجود",
      "همراهی در خرید و تنظیم قرارداد",
    ],
    price: "شروع از ۵ میلیون تومان",
    faq: [
      {
        question: "آیا مشاوره آنلاین هم دارید؟",
        answer: "بله، از طریق پلتفرم‌های ویدیویی امکان‌پذیر است.",
      },
      {
        question: "مدت زمان مشاوره چقدر است؟",
        answer: "معمولاً بین ۱ تا ۲ ساعت.",
      },
    ],
  },
  {
    slug: "sales-support",
    title: "پشتیبانی فروش ملک",
    desc: "ارزیابی دقیق ملک شما، بازاریابی حرفه‌ای و پیدا کردن بهترین خریدار در کوتاه‌ترین زمان ممکن.",
    tips: "تصمیم‌گیری بهتر با اطلاعات دقیق",
    features: [
      "عکاسی حرفه‌ای",
      "تبلیغات در پرتال‌های معتبر",
      "مدیریت بازدیدها",
    ],
    steps: [
      "بازدید از ملک و عکاسی",
      "تعیین قیمت روز بازار",
      "درج آگهی در پلتفرم‌های مختلف",
      "هماهنگی بازدیدها و مذاکره",
    ],
    price: "۲٪ از قیمت فروش",
    faq: [
      {
        question: "هزینه عکاسی جداگانه است؟",
        answer: "خیر، در پکیج پشتیبانی فروش گنجانده شده است.",
      },
    ],
  },
  {
    slug: "rental-management",
    title: "خدمات مدیریت اجاره ملک",
    desc: "هماهنگی بازدیدهای زمان‌بندی شده و مدیریت قرارداد اجاره، وصول اجاره‌بها و رسیدگی به امور ملک در طول دوره اجاره.",
    tips: "افزایش ارزش و جذابیت ملک شما",
    features: ["قرارداد الکترونیکی", "رسیدگی به خرابی‌ها", "وصول منظم اجاره"],
    steps: [
      "بررسی پرونده مستاجر",
      "تنظیم قرارداد محکم",
      "تحویل ملک",
      "خدمات پشتیبانی ماهانه",
    ],
    price: "یک ماه اجاره + مالیات",
    faq: [
      {
        question: "اگر مستاجر اجاره ندهد چه می‌کنید؟",
        answer: "از طریق اقدامات حقوقی و چک‌های تضمین پیگیری می‌کنیم.",
      },
    ],
  },
];

export default function ServiceDetails() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="max-w-3xl mx-auto p-6 text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">خدمت پیدا نشد</h1>
        <p className="text-gray-600">لطفاً آدرس صفحه را بررسی کنید.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* header */}
      <div className="border-b pb-4">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">
          {service.title}
        </h1>
        <p className="text-gray-700 text-lg leading-relaxed">{service.desc}</p>
      </div>

      {/* tipsBox */}
      {service.tips && (
        <div className="bg-cyan-50 border-l-4 border-cyan-500 text-cyan-800 p-4 rounded shadow-sm">
          <span className="font-bold">💡 نکته مهم: </span>
          {service.tips}
        </div>
      )}

      {/*  (Features) */}
      {service.features && service.features.length > 0 && (
        <div className="bg-gray-50 p-5 rounded-xl">
          <h2 className="text-xl font-bold text-gray-800 mb-3">
            ویژگی‌های این خدمت
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {service.features.map((feature, index) => (
              <li key={index} className="flex items-center text-gray-700">
                <span className="text-green-500 ml-2">✔</span> {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/*  (Steps) */}
      {service.steps && service.steps.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-blue-900 mb-4">
            مراحل انجام کار
          </h2>
          <ol className="relative border-r border-gray-200 dark:border-gray-700 mr-4">
            {service.steps.map((step, index) => (
              <li className="mb-10 ml-6" key={index}>
                <span className="absolute flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full -right-4 ring-8 ring-white dark:ring-gray-900 dark:bg-blue-900">
                  <span className="text-blue-800 font-bold">{index + 1}</span>
                </span>
                <h3 className="font-medium text-gray-900">{step}</h3>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/*  (FAQ) */}
      {service.faq && service.faq.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-bold text-blue-900 mb-4">
            سوالات متداول
          </h2>
          <div className="space-y-4">
            {service.faq.map((item, index) => (
              <div
                key={index}
                className="border rounded-lg p-4 bg-white shadow-sm"
              >
                <h3 className="font-bold text-gray-800 mb-2">
                  ❓ {item.question}
                </h3>
                <p className="text-gray-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* contactUs */}
      <div className="pt-6 border-t mt-8 text-center">
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition duration-300">
          درخواست مشاوره رایگان
        </button>
      </div>
    </div>
  );
}
