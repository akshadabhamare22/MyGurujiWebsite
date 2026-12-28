
import {
  Flower2,
  HandHeart,
  BookOpen,
  ArrowRight,
} from "lucide-react";

import { useLanguage } from "../LanguageContext";

const Guruji = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr";

// points array मध्ये बदल कर:
const points = [
  {
    icon: BookOpen,
    title: isMarathi ? "गुरुजी ॲपवर नोंदणी" : "Register on Guruji App",
    description: isMarathi
      ? "गुरुजी ॲपद्वारे आपली प्रोफाइल तयार करून सबस्क्रिप्शन घ्या."
      : "Create your profile and subscribe to the Guruji app.",
  },
  {
    icon: HandHeart,
    title: isMarathi ? "नवीन ग्राहक मिळवा" : "Get New Customers",
    description: isMarathi
      ? "ॲपमधून तुमच्या सेवेसाठी भक्त आणि ग्राहक मिळतील."
      : "Connect with devotees looking for pooja services.",
  },
  {
    icon: Flower2,
    title: isMarathi ? "सोपे कमिशन व्यवस्थापन" : "Easy Commission Management",
    description: isMarathi
      ? "प्रत्येक बुकिंगमधून ॲप मालकाला ठरलेला वाटा मिळेल."
      : "A transparent commission model for every successful booking.",
  },
];
  const marathiFont = isMarathi ? "font-['Mukta']" : "";

  return (
    <section
      id="guruji"
      className="relative overflow-hidden bg-[#FFF9EF] px-5 py-16 lg:px-10 lg:py-20"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#D4B477]/12 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#A05D22]/6 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-[1250px] items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* Left Visual */}
        <div className="relative mx-auto w-full max-w-[480px]">
          <div className="relative flex aspect-[4/4.3] items-center justify-center overflow-hidden rounded-t-[220px] rounded-b-[32px] border border-[#EADBC8] bg-gradient-to-b from-[#F3E6D8] to-[#FFF4E5] shadow-[0_20px_50px_rgba(107,70,51,0.12)]">

            {/* Decorative Circles */}
            <div className="absolute h-[280px] w-[280px] rounded-full border border-[#D4B477]/40 sm:h-[340px] sm:w-[340px]" />
            <div className="absolute h-[225px] w-[225px] rounded-full border border-[#D4B477]/30 sm:h-[280px] sm:w-[280px]" />

            <div className="relative z-10 flex flex-col items-center px-6 text-center">

              <div className="mb-5 flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#C49A60] bg-gradient-to-br from-[#FFF7E8] to-[#F1D7B2] shadow-[0_10px_35px_rgba(107,70,51,0.12)] sm:h-36 sm:w-36">
                <Flower2
                  size={70}
                  strokeWidth={1.2}
                  className="text-[#A05D22] sm:h-[90px] sm:w-[90px]"
                />
              </div>

              <span
                className="mb-2 text-[11px] font-bold tracking-[4px] text-[#A05D22]"
              >
                MY GURUJI
              </span>

              {/* Guruji Heading */}
              <h3
                className={`py-1 text-[30px] font-bold leading-[1.7] text-[#3A2015] sm:text-[36px] ${marathiFont}`}
              >
                {isMarathi ? "गुरुजी" : "Our Guruji"}
              </h3>

              <p
                className={`mt-2 max-w-[240px] text-[13px] font-medium leading-[1.9] sm:text-[14px] ${marathiFont}`}
                style={{ color: "#5E4838" }}
              >
                {isMarathi
                  ? "श्रद्धा, संस्कार आणि परंपरेचा सुंदर संगम."
                  : "A connection rooted in faith, culture and tradition."}
              </p>
            </div>

            {/* Decorative Flower */}
            <div className="absolute bottom-24 right-6 rounded-full border border-[#EADBC8] bg-white p-2.5 text-[#A05D22] shadow-md">
              <Flower2 size={18} />
            </div>
          </div>

          {/* Bottom Label */}
          <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#E0C9A6] bg-white px-5 py-2.5 shadow-[0_10px_30px_rgba(107,70,51,0.16)]">
            <HandHeart size={17} className="shrink-0 text-[#A05D22]" />

            <span
              className={`py-0.5 text-[12.5px] font-bold leading-[1.8] ${marathiFont}`}
              style={{ color: "#42291F" }}
            >
              {isMarathi
                ? "प्रत्येक शुभकार्याला योग्य दिशा"
                : "Guidance for Every Auspicious Occasion"}
            </span>
          </div>
        </div>

        {/* Right Content */}
        <div className="pt-8 text-center lg:pt-0 lg:text-left">

          <div
            className={`mb-3 inline-flex items-center justify-center gap-2 py-1 text-[13px] font-bold leading-[1.8] tracking-wide text-[#A05D22] lg:justify-start ${marathiFont}`}
          >
            <span className="h-px w-7 bg-[#D4B477]" />
            {isMarathi ? "आमचे गुरुजी" : "MEET OUR GURUJI"}
          </div>

          {/* Main Heading */}
          <h2
            className={`mb-4 font-bold ${
              isMarathi
                ? "font-['Mukta'] py-1 text-[30px] leading-[1.7] sm:text-[36px] lg:text-[42px]"
                : "text-[30px] leading-[1.15] sm:text-[36px] lg:text-[42px]"
            }`}
            style={{ color: "#3A2015" }}
          >
            {isMarathi ? (
              <>
                <span className="block">प्रत्येक शुभकार्याला</span>
                <span className="block" style={{ color: "#A05D22" }}>
                  परंपरेची जोड.
                </span>
              </>
            ) : (
              <>
                <span className="block">Every Sacred Moment</span>
                <span className="block" style={{ color: "#A05D22" }}>
                  Deserves the Right Guidance.
                </span>
              </>
            )}
          </h2>

          {/* First Paragraph */}
          <p
            className={`mx-auto mb-3 max-w-[560px] text-[14px] font-medium leading-[1.9] sm:text-[15px] lg:mx-0 ${marathiFont}`}
            style={{ color: "#5E4838" }}
          >
            {isMarathi
              ? "भारतीय संस्कृतीमध्ये गुरुजींचे स्थान अत्यंत महत्त्वाचे आहे. पूजा, धार्मिक विधी आणि शुभकार्य योग्य पद्धतीने पार पाडण्यासाठी गुरुजींचे मार्गदर्शन मोलाचे ठरते."
              : "Guruji hold a special place in Indian traditions. Their guidance plays an important role in performing poojas, religious rituals and auspicious ceremonies with devotion and care."}
          </p>

          {/* Second Paragraph */}
          <p
            className={`mx-auto mb-6 max-w-[560px] text-[14px] font-medium leading-[1.9] sm:text-[15px] lg:mx-0 ${marathiFont}`}
            style={{ color: "#5E4838" }}
          >
            {isMarathi
              ? "My Guruji च्या माध्यमातून तुमच्या धार्मिक सेवांचे नियोजन अधिक सोपे आणि सोयीस्कर करण्याचा आमचा प्रयत्न आहे."
              : "Through My Guruji, we aim to make discovering religious services and planning your ceremonies easier and more convenient."}
          </p>

          {/* Feature List */}
          <div className="mb-7 space-y-4">
            {points.map((point) => {
              const Icon = point.icon;

              return (
                <div
                  key={point.title}
                  className="group flex items-start justify-center gap-3.5 text-left lg:justify-start"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4B477] bg-[#F3E0C8] text-[#934B1D] shadow-sm transition-all duration-300 group-hover:bg-[#A05D22] group-hover:text-white">
                    <Icon size={18} strokeWidth={2.2} />
                  </div>

                  <div>
                    <h3
                      className={`mb-0.5 py-0.5 text-[14px] font-bold leading-[1.8] sm:text-[15px] ${marathiFont}`}
                      style={{ color: "#42291F" }}
                    >
                      {point.title}
                    </h3>

                    <p
                      className={`text-[12.5px] font-medium leading-[1.9] sm:text-[13.5px] ${marathiFont}`}
                      style={{ color: "#5E4838" }}
                    >
                      {point.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className={`group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A05D22] to-[#B87532] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_6px_16px_rgba(160,93,34,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(160,93,34,0.35)] ${marathiFont}`}
          >
            {isMarathi ? "आमच्याशी संपर्क साधा" : "Connect With Us"}

            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </a>

        </div>
      </div>
    </section>
  );
};

export default Guruji;
