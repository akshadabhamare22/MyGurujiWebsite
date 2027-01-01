// import {
//   ArrowRight,
//   Heart,
//   HandHeart,
//   Flower2,
// } from "lucide-react";

// import { useLanguage } from "../LanguageContext";
// import aboutImage from "../assets/guruji-about.png";

// const About = () => {
//   const { language } = useLanguage();
//   const isMarathi = language === "mr";

//   const features = [
//     {
//       icon: <Flower2 size={18} strokeWidth={2.2} />,
//       title: isMarathi ? "पारंपरिक विधी" : "Traditional Rituals",
//       description: isMarathi
//         ? "आपल्या धार्मिक परंपरा आणि विधींचा आदर."
//         : "Respecting our religious traditions and rituals.",
//     },
//     {
//       icon: <HandHeart size={18} strokeWidth={2.2} />,
//       title: isMarathi ? "भक्तीभावाने सेवा" : "Service with Devotion",
//       description: isMarathi
//         ? "प्रत्येक पूजेसाठी श्रद्धा आणि समर्पण."
//         : "Faith and dedication in every pooja.",
//     },
//     {
//       icon: <Heart size={18} strokeWidth={2.2} />,
//       title: isMarathi ? "सोपे बुकिंग" : "Easy Booking",
//       description: isMarathi
//         ? "पूजा बुक करण्याची सोपी आणि सोयीस्कर प्रक्रिया."
//         : "A simple and convenient way to book poojas.",
//     },
//   ];

//   return (
//     <section
//       id="about"
//       className="relative overflow-hidden bg-[#FFFCF7] px-5 py-16 lg:px-10 lg:py-20"
//     >
//       {/* हलका बॅकग्राउंड ग्लो - Hero शी मॅच */}
//       <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#E9BD83]/15 blur-3xl" />
//       <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#D99A52]/15 blur-3xl" />

//       <div className="relative z-10 mx-auto max-w-[1300px]">
//         <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

//           {/* LEFT IMAGE */}
//           <div className="relative mx-auto w-full max-w-[500px]">
//             {/* Decorative outer frame */}
//             <div className="absolute -left-4 -top-4 h-full w-full rounded-[28px] border border-[#D4B477]/60" />

//             {/* Main Image Card */}
//             <div className="relative overflow-hidden rounded-[28px] border-[6px] border-white bg-[#F3E6D8] shadow-[0_20px_50px_rgba(107,70,51,0.16)]">
//               <img
//                 src={aboutImage}
//                 alt="Traditional pooja and spiritual rituals"
//                 className="h-[360px] w-full object-cover sm:h-[440px]"
//               />
//               {/* हलका गोल्डन overlay */}
//               <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#4A2E1E]/10 via-transparent to-transparent" />
//             </div>

//             {/* Floating Badge - Sparkles ऐवजी Flower2 (पारंपरिक) */}
//             <div className="absolute -bottom-5 -right-3 flex items-center gap-2.5 rounded-xl border border-[#E0C9A6] bg-white px-4 py-3 shadow-[0_10px_35px_rgba(107,70,51,0.18)] sm:-right-5">
//               <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4B477] bg-[#F8EBDD] text-[#A05D22] shadow-sm">
//                 <Flower2 size={18} strokeWidth={2.2} />
//               </div>
//               <div>
//                 <p
//                   className={`text-xs font-extrabold sm:text-sm ${
//                     isMarathi ? "font-['Mukta']" : ""
//                   }`}
//                   style={{ color: "#42291F" }}
//                 >
//                   {isMarathi ? "श्रद्धा आणि परंपरा" : "Faith & Tradition"}
//                 </p>
//                 <p
//                   className={`mt-0.5 text-[9px] font-medium sm:text-[10px] ${
//                     isMarathi ? "font-['Mukta']" : ""
//                   }`}
//                   style={{ color: "#5E4838" }}
//                 >
//                   {isMarathi
//                     ? "प्रत्येक शुभ कार्यासाठी"
//                     : "For Every Auspicious Occasion"}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* RIGHT CONTENT */}
//           <div className="pt-4 lg:pt-0 text-center lg:text-left">

//             {/* Small Label */}
//             <div
//               className={`mb-3 inline-flex items-center gap-2 text-[13px] font-bold tracking-wide text-[#A05D22] ${
//                 isMarathi ? "font-['Mukta']" : ""
//               }`}
//             >
//               <span className="h-px w-7 bg-[#D4B477]" />
//               {isMarathi ? "आमच्याबद्दल" : "ABOUT MY GURUJI"}
//             </div>

//             {/* Heading - Marathi साठी Yatra One */}
//             <h2
//               className={`mb-4 font-extrabold tracking-tight ${
//                 isMarathi
//                   ? "font-['Yatra_One'] text-[26px] leading-[1.45] sm:text-[32px] lg:text-[38px]"
//                   : "text-[30px] leading-[1.15] sm:text-[36px] lg:text-[42px]"
//               }`}
//               style={{ color: "#3A2015" }}
//             >
//               {isMarathi ? (
//                 <>
//                   भक्ती, श्रद्धा आणि
//                   <span
//                     className="block sm:inline"
//                     style={{ color: "#A05D22" }}
//                   >
//                     {" "}
//                     परंपरेची जोड.
//                   </span>
//                 </>
//               ) : (
//                 <>
//                   Bringing You Closer to
//                   <span
//                     className="block sm:inline"
//                     style={{ color: "#A05D22" }}
//                   >
//                     {" "}
//                     Tradition.
//                   </span>
//                 </>
//               )}
//             </h2>

//             {/* Paragraphs */}
//             <p
//               className={`mb-3 max-w-[560px] text-[14px] font-medium leading-[1.75] sm:text-[15px] ${
//                 isMarathi ? "font-['Mukta'] mx-auto lg:mx-0" : ""
//               }`}
//               style={{ color: "#5E4838" }}
//             >
//               {isMarathi
//                 ? "माझे गुरुजी हे धार्मिक पूजा आणि विधी बुक करण्यासाठी तयार केलेले एक सोयीस्कर व्यासपीठ आहे. आपल्या घरातील प्रत्येक शुभ प्रसंगी योग्य पूजा सेवा सहज उपलब्ध करून देणे हा आमचा उद्देश आहे."
//                 : "My Guruji is a convenient platform designed to help you book poojas and religious ceremonies. Our aim is to make traditional pooja services more accessible for every auspicious occasion in your home."}
//             </p>

//             <p
//               className={`mb-6 max-w-[560px] text-[14px] font-medium leading-[1.75] sm:text-[15px] ${
//                 isMarathi ? "font-['Mukta'] mx-auto lg:mx-0" : ""
//               }`}
//               style={{ color: "#5E4838" }}
//             >
//               {isMarathi
//                 ? "धार्मिक परंपरांचे महत्त्व जपत, पूजा बुक करण्याची प्रक्रिया अधिक सोपी आणि सुलभ करण्याचा आमचा प्रयत्न आहे."
//                 : "We believe in preserving the importance of religious traditions while making the process of booking pooja services simple and convenient."}
//             </p>

//             {/* Features */}
//             <div className="mb-7 space-y-4">
//               {features.map((feature, index) => (
//                 <div
//                   key={index}
//                   className="flex items-start justify-center gap-3.5 text-left lg:justify-start"
//                 >
//                   <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4B477] bg-[#F3E0C8] text-[#934B1D] shadow-sm">
//                     {feature.icon}
//                   </div>

//                   <div>
//                     <h3
//                       className={`mb-0.5 text-[14px] font-extrabold sm:text-[15px] ${
//                         isMarathi ? "font-['Mukta']" : ""
//                       }`}
//                       style={{ color: "#42291F" }}
//                     >
//                       {feature.title}
//                     </h3>
//                     <p
//                       className={`text-[12.5px] font-medium leading-[1.6] sm:text-[13.5px] ${
//                         isMarathi ? "font-['Mukta']" : ""
//                       }`}
//                       style={{ color: "#5E4838" }}
//                     >
//                       {feature.description}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Button */}
//             <a
//               href="#services"
//               className={`group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A05D22] to-[#B87532] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_6px_16px_rgba(160,93,34,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(160,93,34,0.35)] ${
//                 isMarathi ? "font-['Mukta']" : ""
//               }`}
//             >
//               {isMarathi ? "आमच्या सेवा पहा" : "Explore Our Services"}
//               <ArrowRight
//                 size={15}
//                 className="transition-transform duration-300 group-hover:translate-x-0.5"
//               />
//             </a>

//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;

import {
  ArrowRight,
  Heart,
  HandHeart,
  Flower2,
} from "lucide-react";

import { useLanguage } from "../LanguageContext";
import aboutImage from "../assets/guruji-about.png";

const About = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr";

  const features = [
    {
      icon: <Flower2 size={18} strokeWidth={2.2} />,
      title: isMarathi ? "बुकिंगपूर्वी तुलना करा" : "Compare Before You Book",
      description: isMarathi
        ? "अनुभव, वेदपाठशाळेची पार्श्वभूमी, रेटिंग आणि अचूक दक्षिणा तपासा."
        : "Check years of experience, Vedic Pathshala background, ratings, and exact Dakshina fees.",
    },
    {
      icon: <HandHeart size={18} strokeWidth={2.2} />,
      title: isMarathi ? "थेट आणि खाजगी संवाद" : "Direct & Private Communication",
      description: isMarathi
        ? "बुकिंग निश्चित होताच ॲपमधील चॅट, साहित्य यादी आणि मास्क्ड कॉलिंग सुरू होते."
        : "Unlock in-app chat, Samagri checklist, and masked calling right after booking confirmation.",
    },
    {
      icon: <Heart size={18} strokeWidth={2.2} />,
      title: isMarathi ? "छोटे टोकन, निश्चिंत मन" : "Small Token, Peace of Mind",
      description: isMarathi
        ? "छोट्या आगाऊ टोकनने मुहूर्त निश्चित करा आणि उरलेली रक्कम पूजेनंतर थेट द्या."
        : "Confirm your Muhurat with a small advance token and pay the balance directly after the pooja.",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FFFCF7] px-5 py-16 lg:px-10 lg:py-20"
    >
      {/* हलका बॅकग्राउंड ग्लो - Hero शी मॅच */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#E9BD83]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#D99A52]/15 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1300px]">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* LEFT IMAGE */}
          <div className="relative mx-auto w-full max-w-[500px]">
            {/* Decorative outer frame */}
            <div className="absolute -left-4 -top-4 h-full w-full rounded-[28px] border border-[#D4B477]/60" />

            {/* Main Image Card */}
            <div className="relative overflow-hidden rounded-[28px] border-[6px] border-white bg-[#F3E6D8] shadow-[0_20px_50px_rgba(107,70,51,0.16)]">
              <img
                src={aboutImage}
                alt="Traditional pooja and spiritual rituals"
                className="h-[360px] w-full object-cover sm:h-[440px]"
              />
              {/* हलका गोल्डन overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#4A2E1E]/10 via-transparent to-transparent" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-5 -right-3 flex items-center gap-2.5 rounded-xl border border-[#E0C9A6] bg-white px-4 py-3 shadow-[0_10px_35px_rgba(107,70,51,0.18)] sm:-right-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4B477] bg-[#F8EBDD] text-[#A05D22] shadow-sm">
                <Flower2 size={18} strokeWidth={2.2} />
              </div>
              <div>
                <p
                  className={`text-xs font-extrabold sm:text-sm ${
                    isMarathi ? "font-['Mukta']" : ""
                  }`}
                  style={{ color: "#42291F" }}
                >
                  {isMarathi ? "श्रद्धा आणि परंपरा" : "Faith & Tradition"}
                </p>
                <p
                  className={`mt-0.5 text-[9px] font-medium sm:text-[10px] ${
                    isMarathi ? "font-['Mukta']" : ""
                  }`}
                  style={{ color: "#5E4838" }}
                >
                  {isMarathi
                    ? "प्रत्येक शुभ कार्यासाठी"
                    : "For Every Auspicious Occasion"}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="pt-4 lg:pt-0 text-center lg:text-left">

            {/* Small Label */}
            <div
              className={`mb-3 inline-flex items-center gap-2 text-[13px] font-bold tracking-wide text-[#A05D22] ${
                isMarathi ? "font-['Mukta']" : ""
              }`}
            >
              <span className="h-px w-7 bg-[#D4B477]" />
              {isMarathi ? "आमच्याबद्दल" : "ABOUT MY GURUJI"}
            </div>

            {/* Heading */}
            <h2
              className={`mb-4 font-extrabold tracking-tight ${
                isMarathi
                  ? "font-['Yatra_One'] text-[26px] leading-[1.45] sm:text-[32px] lg:text-[38px]"
                  : "text-[30px] leading-[1.15] sm:text-[36px] lg:text-[42px]"
              }`}
              style={{ color: "#3A2015" }}
            >
              {isMarathi ? "प्रत्येक धार्मिक विधी सोपा, पारदर्शक आणि विश्वासार्ह." : "Making Every Sacred Ritual Simple, Transparent & Trusted."}
            </h2>

            {/* Paragraphs */}
            <p
              className={`mb-3 max-w-[560px] text-[14px] font-medium leading-[1.75] sm:text-[15px] ${
                isMarathi ? "font-['Mukta'] mx-auto lg:mx-0" : ""
              }`}
              style={{ color: "#5E4838" }}
            >
              {isMarathi ? "माझे गुरुजी हे नाशिकचे गुरुजी व पूजा ऑनलाइन बुकिंगसाठीचे खास व्यासपीठ आहे. गंगापूर रोड, कॉलेज रोड, इंदिरा नगर किंवा पंचवटी येथील घरगुती विधीसाठी स्थानिक गुरुजी हवे असोत, किंवा त्र्यंबकेश्वर विधींसाठी अनुभवी पुरोहित — आम्ही काही टॅपमध्ये तुमच्या कुटुंबाला पडताळणी केलेल्या गुरुजींशी जोडतो." : "My Guruji is Nashik's dedicated online Guruji and pooja booking platform. Whether you need a local priest for a home ritual in Gangapur Road, College Road, Indira Nagar, or Panchavati—or an experienced purohit for Trimbakeshwar vidhis—we connect your family with verified Gurujis in just a few taps."}
            </p>

            <p
              className={`mb-6 max-w-[560px] text-[14px] font-medium leading-[1.75] sm:text-[15px] ${
                isMarathi ? "font-['Mukta'] mx-auto lg:mx-0" : ""
              }`}
              style={{ color: "#5E4838" }}
            >
              {isMarathi ? "कोणताही एक पुरोहित नेमून देणाऱ्या मध्यस्थ सेवांप्रमाणे नाही, माझे गुरुजीमध्ये निवड तुमच्या हातात आहे. प्रोफाइल पहा, कॅलेंडरची थेट उपलब्धता तपासा, साहित्यासह किंवा साहित्याशिवाय दक्षिणेची तुलना करा आणि तुमच्या कुटुंबासाठी योग्य गुरुजी निवडा." : "Unlike middleman services that assign a random priest, My Guruji puts the choice in your hands. Browse profiles, check real-time calendar availability, compare Dakshina fees with or without Samagri, and choose the right Guruji for your family."}
            </p>

            {/* Features */}
            <div className="mb-7 space-y-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start justify-center gap-3.5 text-left lg:justify-start"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4B477] bg-[#F3E0C8] text-[#934B1D] shadow-sm">
                    {feature.icon}
                  </div>

                  <div>
                    <h3
                      className={`mb-0.5 text-[14px] font-extrabold sm:text-[15px] ${
                        isMarathi ? "font-['Mukta']" : ""
                      }`}
                      style={{ color: "#42291F" }}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className={`text-[12.5px] font-medium leading-[1.6] sm:text-[13.5px] ${
                        isMarathi ? "font-['Mukta']" : ""
                      }`}
                      style={{ color: "#5E4838" }}
                    >
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Button */}
            {/* <a
              href="#services"
              className={`group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A05D22] to-[#B87532] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_6px_16px_rgba(160,93,34,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(160,93,34,0.35)] ${
                isMarathi ? "font-['Mukta']" : ""
              }`}
            >
              {isMarathi ? "सर्व पूजा पहा" : "See All Poojas"}
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </a> */}

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;