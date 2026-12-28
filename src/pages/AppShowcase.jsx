// import { useState, useEffect, useRef } from "react";
// import {
//   ArrowRight,
//   Smartphone,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";

// import { useLanguage } from "../LanguageContext";

// // App Screenshots
// import home from "../assets/images/home-mr.png";
// import languageselect from "../assets/images/languageselect.png";
// import login from "../assets/images/login-mr.png";
// import menu from "../assets/images/menu-mr.png";
// import otp from "../assets/images/OTP-mr.png";
// import profile1 from "../assets/images/profile1-mr.png";
// import profile2 from "../assets/images/profile2-mr.png";
// import profile3 from "../assets/images/profile3-mr.png";
// import splash from "../assets/images/splash-en.png";
// import welcome from "../assets/images/welcome-mr.png";

// const AppShowcase = () => {
//   const { language } = useLanguage();
//   const isMarathi = language === "mr";

//   const screens = [
//     {
//       number: "01",
//       title: isMarathi ? "स्प्लॅश स्क्रीन" : "Splash Screen",
//       description: isMarathi
//         ? "My Guruji अॅपची सुंदर सुरुवात."
//         : "A beautiful introduction to My Guruji.",
//       image: splash,
//     },
//     {
//       number: "02",
//       title: isMarathi ? "वेलकम स्क्रीन" : "Welcome Screen",
//       description: isMarathi
//         ? "तुमच्या भक्तिमय प्रवासाची सुरुवात."
//         : "Welcome to your devotional journey.",
//       image: welcome,
//     },
//     {
//       number: "03",
//       title: isMarathi ? "भाषा निवड" : "Language Selection",
//       description: isMarathi
//         ? "आपल्या आवडीची भाषा निवडा."
//         : "Choose your preferred language.",
//       image: languageselect,
//     },
//     {
//       number: "04",
//       title: isMarathi ? "लॉगिन" : "Login",
//       description: isMarathi
//         ? "सहज आणि सुरक्षित प्रवेश."
//         : "Simple and convenient app access.",
//       image: login,
//     },
//     {
//       number: "05",
//       title: isMarathi ? "OTP पडताळणी" : "OTP Verification",
//       description: isMarathi
//         ? "OTP द्वारे मोबाईल क्रमांकाची पडताळणी."
//         : "Verify your mobile number using OTP.",
//       image: otp,
//     },
//     {
//       number: "06",
//       title: isMarathi ? "होम स्क्रीन" : "Home Screen",
//       description: isMarathi
//         ? "अॅपवरील प्रमुख सेवा आणि माहिती."
//         : "Explore services and important information.",
//       image: home,
//     },
//     {
//       number: "07",
//       title: isMarathi ? "मेन्यू" : "Menu",
//       description: isMarathi
//         ? "सर्व पर्याय एकाच ठिकाणी."
//         : "All important options in one place.",
//       image: menu,
//     },
//     {
//       number: "08",
//       title: isMarathi ? "प्रोफाइल" : "Profile",
//       description: isMarathi
//         ? "आपली वैयक्तिक माहिती पहा."
//         : "View your personal profile.",
//       image: profile1,
//     },
//     {
//       number: "09",
//       title: isMarathi ? "प्रोफाइल माहिती" : "Profile Information",
//       description: isMarathi
//         ? "आपली माहिती व्यवस्थापित करा."
//         : "Manage your profile information.",
//       image: profile2,
//     },
//     {
//       number: "10",
//       title: isMarathi ? "प्रोफाइल सेटिंग्स" : "Profile Settings",
//       description: isMarathi
//         ? "प्रोफाइलचे इतर पर्याय पहा."
//         : "Explore additional profile options.",
//       image: profile3,
//     },
//   ];

//   const [activeIndex, setActiveIndex] = useState(5);
//   const [imageErrors, setImageErrors] = useState({});
//   const touchStart = useRef(0);

//   const nextSlide = () => {
//     setActiveIndex((current) => (current + 1) % screens.length);
//   };

//   const prevSlide = () => {
//     setActiveIndex(
//       (current) => (current - 1 + screens.length) % screens.length
//     );
//   };

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setActiveIndex((current) => (current + 1) % screens.length);
//     }, 3000);

//     return () => clearInterval(timer);
//   }, [screens.length]);

//   const getOffset = (index) => {
//     let offset = index - activeIndex;

//     if (offset > screens.length / 2) {
//       offset -= screens.length;
//     }

//     if (offset < -screens.length / 2) {
//       offset += screens.length;
//     }

//     return offset;
//   };

//   const handleTouchStart = (e) => {
//     touchStart.current = e.touches[0].clientX;
//   };

//   const handleTouchEnd = (e) => {
//     const difference =
//       touchStart.current - e.changedTouches[0].clientX;

//     if (Math.abs(difference) > 45) {
//       if (difference > 0) {
//         nextSlide();
//       } else {
//         prevSlide();
//       }
//     }
//   };

//   return (
//     <section
//       id="app-showcase"
//       className="relative overflow-hidden bg-[#FFF4E5] px-5 py-16 lg:px-10 lg:py-20"
//     >
//       {/* Background Decorations */}
//       <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#D4B477]/15 blur-3xl" />
//       <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#A05D22]/10 blur-3xl" />

//       <div className="relative z-10 mx-auto max-w-[1300px]">
// {/* Heading - एकाच ओळीत */}
// <div className="mx-auto mb-10 flex max-w-[1000px] flex-col items-center justify-center text-center">

//   <div
//     className={`mb-3 inline-flex items-center justify-center gap-2 text-[13px] font-bold tracking-wider text-[#A05D22] ${
//       isMarathi ? "font-['Mukta']" : ""
//     }`}
//   >
//     <span className="h-px w-7 bg-[#D4B477]" />
//     {isMarathi ? "आमचे मोबाईल अॅप" : "OUR MOBILE APP"}
//     <span className="h-px w-7 bg-[#D4B477]" />
//   </div>

//   {/* Main Heading - एकाच ओळीत (Desktop वर) */}
//   <h2
//     className={`mb-3 text-center font-extrabold lg:whitespace-nowrap ${
//       isMarathi
//         ? "font-['Yatra_One'] text-[23px] leading-[1.45] sm:text-[29px] lg:text-[33px]"
//         : "text-[26px] leading-[1.15] sm:text-[32px] lg:text-[38px]"
//     }`}
//     style={{ color: "#3A2015" }}
//   >
//     {isMarathi ? (
//       <>
//         तुमच्या भक्तीचा साथीदार,{" "}
//         <span style={{ color: "#A05D22" }}>आता मोबाईलवर.</span>
//       </>
//     ) : (
//       <>
//         Your Pooja Companion,{" "}
//         <span style={{ color: "#A05D22" }}>On Your Phone.</span>
//       </>
//     )}
//   </h2>

//   {/* Paragraph */}
//   <p
//     className={`mx-auto max-w-[540px] text-center text-[14px] font-semibold leading-[1.7] sm:text-[15px] ${
//       isMarathi ? "font-['Mukta']" : ""
//     }`}
//     style={{ color: "#3A2015" }}
//   >
//     {isMarathi
//       ? "माझे गुरुजी मोबाईल अॅपद्वारे पूजा सेवा पहा आणि आपल्या धार्मिक विधींचे बुकिंग सहज करा."
//       : "Discover pooja services and manage your religious ceremony bookings conveniently with the My Guruji mobile app."}
//   </p>
// </div>

//         {/* App Screens Slider */}
//         <div
//           className="relative mx-auto max-w-[1100px]"
//           onTouchStart={handleTouchStart}
//           onTouchEnd={handleTouchEnd}
//         >
//           <div
//             className="relative flex h-[510px] items-center justify-center overflow-hidden sm:h-[560px]"
//             style={{ perspective: "1200px" }}
//           >
//             {screens.map((screen, index) => {
//               const offset = getOffset(index);
//               const isActive = offset === 0;
//               const isVisible = Math.abs(offset) <= 1;

//               return (
//                 <div
//                   key={screen.number}
//                   onClick={() => setActiveIndex(index)}
//                   className="absolute left-1/2 top-1/2 cursor-pointer"
//                   style={{
//                     zIndex: 10 - Math.abs(offset),
//                     opacity: isVisible ? (isActive ? 1 : 0.65) : 0,
//                     pointerEvents: isVisible ? "auto" : "none",
//                     transform: `
//                       translate(-50%, -50%)
//                       translateX(${offset * 76}%)
//                       scale(${isActive ? 1 : 0.78})
//                       rotateY(${offset * -12}deg)
//                     `,
//                     filter: isActive ? "none" : "blur(1px)",
//                     transition:
//                       "transform 750ms cubic-bezier(0.22,1,0.36,1), opacity 600ms ease, filter 600ms ease",
//                   }}
//                 >
//                   <div
//                     className={`w-[225px] rounded-[28px] border-[6px] border-white bg-white p-2 sm:w-[260px] ${
//                       isActive
//                         ? "shadow-[0_30px_70px_rgba(74,48,37,0.25)]"
//                         : "shadow-[0_15px_35px_rgba(74,48,37,0.14)]"
//                     }`}
//                   >
//                     <div className="relative h-[355px] overflow-hidden rounded-[19px] bg-[#FFF9EF]">
//                       {!imageErrors[screen.number] ? (
//                         <img
//                           src={screen.image}
//                           alt={screen.title}
//                           loading={Math.abs(offset) === 0 ? "eager" : "lazy"}
//                           className="h-full w-full object-cover object-top"
//                           onError={() =>
//                             setImageErrors((prev) => ({
//                               ...prev,
//                               [screen.number]: true,
//                             }))
//                           }
//                         />
//                       ) : (
//                         <div className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center">
//                           <Smartphone size={38} className="text-[#A05D22]" />
//                           <p className="text-sm font-bold text-[#4A3025]">
//                             {screen.title}
//                           </p>
//                           <p className="text-xs text-[#5E4838]">
//                             {isMarathi
//                               ? "अॅप स्क्रीनशॉट येथे जोडा"
//                               : "Add your app screenshot here"}
//                           </p>
//                         </div>
//                       )}
//                     </div>

//                     <div className="px-2 py-3 text-center">
//                       <span className="text-[10px] font-bold tracking-[2px] text-[#A05D22]">
//                         SCREEN {screen.number}
//                       </span>
//                       <p className="mt-1 text-sm font-bold text-[#4A3025]">
//                         {screen.title}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           {/* Previous Button */}
//           <button
//             type="button"
//             onClick={prevSlide}
//             aria-label="Previous screen"
//             className="absolute left-0 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#EADBC8] bg-white text-[#A05D22] shadow-lg transition hover:scale-110 hover:bg-[#A05D22] hover:text-white sm:left-10 sm:h-12 sm:w-12"
//           >
//             <ChevronLeft size={23} />
//           </button>

//           {/* Next Button */}
//           <button
//             type="button"
//             onClick={nextSlide}
//             aria-label="Next screen"
//             className="absolute right-0 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#EADBC8] bg-white text-[#A05D22] shadow-lg transition hover:scale-110 hover:bg-[#A05D22] hover:text-white sm:right-10 sm:h-12 sm:w-12"
//           >
//             <ChevronRight size={23} />
//           </button>
//         </div>

// {/* Active Screen Details - नेहमी मध्यभागी */}
// <div className="mt-1 flex w-full flex-col items-center justify-center text-center">
//   <div className="mb-3 flex items-center justify-center gap-2">
//     <span className="h-1.5 w-1.5 rounded-full bg-[#A05D22]" />
//     <span className="text-xs font-bold tracking-widest text-[#A05D22]">
//       {screens[activeIndex].number} / 10
//     </span>
//   </div>

//   <h3
//     className={`text-center text-xl font-bold text-[#4A3025] ${
//       isMarathi ? "font-['Mukta']" : ""
//     }`}
//   >
//     {screens[activeIndex].title}
//   </h3>

//   <p
//     className={`mx-auto mt-2 w-full max-w-[480px] text-center text-sm leading-6 text-[#5E4838] ${
//       isMarathi ? "font-['Mukta']" : ""
//     }`}
//   >
//     {screens[activeIndex].description}
//   </p>
// </div>

//         {/* Pagination */}
//         <div className="mt-7 flex items-center justify-center gap-2">
//           {screens.map((screen, index) => (
//             <button
//               key={screen.number}
//               type="button"
//               onClick={() => setActiveIndex(index)}
//               aria-label={`Go to ${screen.title}`}
//               className={`h-2 rounded-full transition-all duration-500 ${
//                 activeIndex === index
//                   ? "w-8 bg-[#A05D22]"
//                   : "w-2 bg-[#D4B477]/60 hover:bg-[#A05D22]/60"
//               }`}
//             />
//           ))}
//         </div>

//         {/* Bottom CTA */}
//         <div className="mt-12 flex flex-col items-center gap-4 text-center">
//           <p
//             className={`text-sm font-semibold text-[#5E4838] ${
//               isMarathi ? "font-['Mukta']" : ""
//             }`}
//           >
//             {isMarathi
//               ? "तुमच्या धार्मिक सेवांसाठी एक सोयीस्कर व्यासपीठ."
//               : "Everything you need for your devotional journey."}
//           </p>

//           <a
//             href="#contact"
//             className={`group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A05D22] to-[#B87532] px-6 py-3 text-sm font-bold text-white shadow-[0_6px_16px_rgba(160,93,34,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(160,93,34,0.35)] ${
//               isMarathi ? "font-['Mukta']" : ""
//             }`}
//           >
//             {isMarathi ? "अधिक माहिती मिळवा" : "Know More"}
//             <ArrowRight
//               size={16}
//               className="transition-transform group-hover:translate-x-0.5"
//             />
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AppShowcase;

import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Smartphone,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { useLanguage } from "../LanguageContext";

// Images Import (Folders नुसार योग्य नावे)
import splashEn from "../assets/images/splash1-en.jpeg";
import splashMr from "../assets/images/splash1-mr.jpeg";

import welcomeEn from "../assets/images/splash-en.jpeg";
import welcomeMr from "../assets/images/splash-mr.jpeg";

import langEn from "../assets/images/lang-en.jpeg";
import langMr from "../assets/images/lang-mr.jpeg";

import loginEn from "../assets/images/login-en.jpeg";
import loginMr from "../assets/images/login-mr.jpeg";

import otpEn from "../assets/images/verifyotp-en.jpeg";
import otpMr from "../assets/images/verifyotp-mr.jpeg";

import homeEn from "../assets/images/home-en.jpeg";
import homeMr from "../assets/images/home-mr.jpeg";

import roleEn from "../assets/images/roleselection-en.jpeg";
import roleMr from "../assets/images/roleselection-mr.jpeg";

import profileEn from "../assets/images/profile-en.jpeg";
import profileMr from "../assets/images/profile-mr.jpeg";

import bookingEn from "../assets/images/bookings-en.jpeg";
import bookingMr from "../assets/images/bookings-mr.jpeg";

const AppShowcase = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr";

  // आपोआप भाषेनुसार इमेज निवडण्यासाठी फंक्शन
  const getImage = (enImg, mrImg) => (isMarathi ? mrImg : enImg);

  const screens = [
    {
      number: "01",
      title: isMarathi ? "स्प्लॅश स्क्रीन" : "Splash Screen",
      description: isMarathi
        ? "My Guruji अॅपची सुंदर सुरुवात."
        : "A beautiful introduction to My Guruji.",
      image: getImage(splashEn, splashMr),
    },
    {
      number: "02",
      title: isMarathi ? "वेलकम स्क्रीन" : "Welcome Screen",
      description: isMarathi
        ? "तुमच्या भक्तिमय प्रवासाची सुरुवात."
        : "Welcome to your devotional journey.",
      image: getImage(welcomeEn, welcomeMr),
    },
    {
      number: "03",
      title: isMarathi ? "भाषा निवड" : "Language Selection",
      description: isMarathi
        ? "आपल्या आवडीची भाषा निवडा."
        : "Choose your preferred language.",
      image: getImage(langEn, langMr),
    },
    {
      number: "04",
      title: isMarathi ? "लॉगिन" : "Login",
      description: isMarathi
        ? "सहज आणि सुरक्षित प्रवेश."
        : "Simple and convenient app access.",
      image: getImage(loginEn, loginMr),
    },
    {
      number: "05",
      title: isMarathi ? "OTP पडताळणी" : "OTP Verification",
      description: isMarathi
        ? "OTP द्वारे मोबाईल क्रमांकाची पडताळणी."
        : "Verify your mobile number using OTP.",
      image: getImage(otpEn, otpMr),
    },
    {
      number: "06",
      title: isMarathi ? "होम स्क्रीन" : "Home Screen",
      description: isMarathi
        ? "अॅपवरील प्रमुख सेवा आणि माहिती."
        : "Explore services and important information.",
      image: getImage(homeEn, homeMr),
    },
    {
      number: "07",
      title: isMarathi ? "भूमिका निवड" : "Role Selection",
      description: isMarathi
        ? "तुमची भूमिका निवडा आणि पुढे जा."
        : "Select your role and continue.",
      image: getImage(roleEn, roleMr),
    },
    {
      number: "08",
      title: isMarathi ? "प्रोफाइल" : "Profile",
      description: isMarathi
        ? "आपली वैयक्तिक माहिती पहा."
        : "View your personal profile.",
      image: getImage(profileEn, profileMr),
    },
    {
      number: "09",
      title: isMarathi ? "बुकिंग्ज" : "Bookings",
      description: isMarathi
        ? "तुमच्या सर्व पूजा बुकिंग्स पहा."
        : "View all your pooja bookings.",
      image: getImage(bookingEn, bookingMr),
    },
  ];

  const [activeIndex, setActiveIndex] = useState(5);
  const [imageErrors, setImageErrors] = useState({});
  const touchStart = useRef(0);

  // भाषा बदलल्यावर इमेज एरर स्टेट रिसेट करा
  useEffect(() => {
    setImageErrors({});
  }, [language]);

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % screens.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (current) => (current - 1 + screens.length) % screens.length
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % screens.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [screens.length]);

  const getOffset = (index) => {
    let offset = index - activeIndex;

    if (offset > screens.length / 2) {
      offset -= screens.length;
    }

    if (offset < -screens.length / 2) {
      offset += screens.length;
    }

    return offset;
  };

  const handleTouchStart = (e) => {
    touchStart.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const difference =
      touchStart.current - e.changedTouches[0].clientX;

    if (Math.abs(difference) > 45) {
      if (difference > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  return (
    <section
      id="app-showcase"
      className="relative overflow-hidden bg-[#FFF4E5] px-5 py-16 lg:px-10 lg:py-20"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#D4B477]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#A05D22]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1300px]">
        {/* Heading */}
        <div className="mx-auto mb-10 flex max-w-[1000px] flex-col items-center justify-center text-center">
          <div
            className={`mb-3 inline-flex items-center justify-center gap-2 text-[13px] font-bold tracking-wider text-[#A05D22] ${
              isMarathi ? "font-['Mukta']" : ""
            }`}
          >
            <span className="h-px w-7 bg-[#D4B477]" />
            {isMarathi ? "आमचे मोबाईल अॅप" : "OUR MOBILE APP"}
            <span className="h-px w-7 bg-[#D4B477]" />
          </div>

          <h2
            className={`mb-3 text-center font-extrabold lg:whitespace-nowrap ${
              isMarathi
                ? "font-['Yatra_One'] text-[23px] leading-[1.45] sm:text-[29px] lg:text-[33px]"
                : "text-[26px] leading-[1.15] sm:text-[32px] lg:text-[38px]"
            }`}
            style={{ color: "#3A2015" }}
          >
            {isMarathi ? (
              <>
                तुमच्या भक्तीचा साथीदार,{" "}
                <span style={{ color: "#A05D22" }}>आता मोबाईलवर.</span>
              </>
            ) : (
              <>
                Your Pooja Companion,{" "}
                <span style={{ color: "#A05D22" }}>On Your Phone.</span>
              </>
            )}
          </h2>

          <p
            className={`mx-auto max-w-[540px] text-center text-[14px] font-semibold leading-[1.7] sm:text-[15px] ${
              isMarathi ? "font-['Mukta']" : ""
            }`}
            style={{ color: "#3A2015" }}
          >
            {isMarathi
              ? "माझे गुरुजी मोबाईल अॅपद्वारे पूजा सेवा पहा आणि आपल्या धार्मिक विधींचे बुकिंग सहज करा."
              : "Discover pooja services and manage your religious ceremony bookings conveniently with the My Guruji mobile app."}
          </p>
        </div>

        {/* App Screens Slider */}
        <div
          className="relative mx-auto max-w-[1100px]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="relative flex h-[510px] items-center justify-center overflow-hidden sm:h-[560px]"
            style={{ perspective: "1200px" }}
          >
            {screens.map((screen, index) => {
              const offset = getOffset(index);
              const isActive = offset === 0;
              const isVisible = Math.abs(offset) <= 1;

              return (
                <div
                  key={screen.number}
                  onClick={() => setActiveIndex(index)}
                  className="absolute left-1/2 top-1/2 cursor-pointer"
                  style={{
                    zIndex: 10 - Math.abs(offset),
                    opacity: isVisible ? (isActive ? 1 : 0.65) : 0,
                    pointerEvents: isVisible ? "auto" : "none",
                    transform: `
                      translate(-50%, -50%)
                      translateX(${offset * 76}%)
                      scale(${isActive ? 1 : 0.78})
                      rotateY(${offset * -12}deg)
                    `,
                    filter: isActive ? "none" : "blur(1px)",
                    transition:
                      "transform 750ms cubic-bezier(0.22,1,0.36,1), opacity 600ms ease, filter 600ms ease",
                  }}
                >
                  <div
                    className={`w-[225px] rounded-[28px] border-[6px] border-white bg-white p-2 sm:w-[260px] ${
                      isActive
                        ? "shadow-[0_30px_70px_rgba(74,48,37,0.25)]"
                        : "shadow-[0_15px_35px_rgba(74,48,37,0.14)]"
                    }`}
                  >
                    <div className="relative h-[355px] overflow-hidden rounded-[19px] bg-[#FFF9EF]">
                      {!imageErrors[screen.number] ? (
                        <img
                          src={screen.image}
                          alt={screen.title}
                          loading={Math.abs(offset) === 0 ? "eager" : "lazy"}
                          className="h-full w-full object-cover object-top"
                          onError={() =>
                            setImageErrors((prev) => ({
                              ...prev,
                              [screen.number]: true,
                            }))
                          }
                        />
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center">
                          <Smartphone size={38} className="text-[#A05D22]" />
                          <p className="text-sm font-bold text-[#4A3025]">
                            {screen.title}
                          </p>
                          <p className="text-xs text-[#5E4838]">
                            {isMarathi
                              ? "अॅप स्क्रीनशॉट येथे जोडा"
                              : "Add your app screenshot here"}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="px-2 py-3 text-center">
                      <span className="text-[10px] font-bold tracking-[2px] text-[#A05D22]">
                        SCREEN {screen.number}
                      </span>
                      <p className="mt-1 text-sm font-bold text-[#4A3025]">
                        {screen.title}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Previous Button */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous screen"
            className="absolute left-0 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#EADBC8] bg-white text-[#A05D22] shadow-lg transition hover:scale-110 hover:bg-[#A05D22] hover:text-white sm:left-10 sm:h-12 sm:w-12"
          >
            <ChevronLeft size={23} />
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next screen"
            className="absolute right-0 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#EADBC8] bg-white text-[#A05D22] shadow-lg transition hover:scale-110 hover:bg-[#A05D22] hover:text-white sm:right-10 sm:h-12 sm:w-12"
          >
            <ChevronRight size={23} />
          </button>
        </div>

        {/* Active Screen Details */}
        <div className="mt-1 flex w-full flex-col items-center justify-center text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A05D22]" />
            <span className="text-xs font-bold tracking-widest text-[#A05D22]">
              {screens[activeIndex].number} / {screens.length}
            </span>
          </div>

          <h3
            className={`text-center text-xl font-bold text-[#4A3025] ${
              isMarathi ? "font-['Mukta']" : ""
            }`}
          >
            {screens[activeIndex].title}
          </h3>

          <p
            className={`mx-auto mt-2 w-full max-w-[480px] text-center text-sm leading-6 text-[#5E4838] ${
              isMarathi ? "font-['Mukta']" : ""
            }`}
          >
            {screens[activeIndex].description}
          </p>
        </div>

        {/* Pagination */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {screens.map((screen, index) => (
            <button
              key={screen.number}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to ${screen.title}`}
              className={`h-2 rounded-full transition-all duration-500 ${
                activeIndex === index
                  ? "w-8 bg-[#A05D22]"
                  : "w-2 bg-[#D4B477]/60 hover:bg-[#A05D22]/60"
              }`}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <p
            className={`text-sm font-semibold text-[#5E4838] ${
              isMarathi ? "font-['Mukta']" : ""
            }`}
          >
            {isMarathi
              ? "तुमच्या धार्मिक सेवांसाठी एक सोयीस्कर व्यासपीठ."
              : "Everything you need for your devotional journey."}
          </p>

          <a
            href="#contact"
            className={`group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A05D22] to-[#B87532] px-6 py-3 text-sm font-bold text-white shadow-[0_6px_16px_rgba(160,93,34,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(160,93,34,0.35)] ${
              isMarathi ? "font-['Mukta']" : ""
            }`}
          >
            {isMarathi ? "अधिक माहिती मिळवा" : "Know More"}
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;