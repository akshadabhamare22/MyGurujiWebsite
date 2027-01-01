
// import {
//   ArrowRight,
//   CalendarDays,
//   Flower2,
//   ShieldCheck,
//   Heart,
// } from "lucide-react";

// import { useLanguage } from "../LanguageContext";
// import heroBg from "../assets/guruji-hero-bg.png";

// const Hero = () => {
//   const { language } = useLanguage();
//   const isMarathi = language === "mr";

//   const highlights = [
//     {
//       icon: CalendarDays,
//       title: isMarathi ? "सोपे बुकिंग" : "Easy Booking",
//       desc: isMarathi ? "सहज पूजा नोंदणी" : "Simple Process",
//     },
//     {
//       icon: Flower2,
//       title: isMarathi ? "पारंपरिक पूजा" : "Traditional Poojas",
//       desc: isMarathi ? "विधीनुसार धार्मिक सेवा" : "Authentic Rituals",
//     },
//     {
//       icon: ShieldCheck,
//       title: isMarathi ? "विश्वासार्ह सेवा" : "Trusted Service",
//       desc: isMarathi ? "श्रद्धा आणि विश्वास" : "Faith & Trust",
//     },
//   ];

//   return (
//     <main>
//       <section
//         id="home"
//         className="relative isolate min-h-[calc(100svh-88px)] overflow-hidden bg-[#FFF4E5] bg-center bg-no-repeat"
//         style={{
//           backgroundImage: `url(${heroBg})`,
//           backgroundSize: "100% 100%",
//         }}
//       >
//         {/* Background Overlay */}
//         <div className="pointer-events-none absolute inset-0 -z-10 bg-[#FFF8ED]/30" />

//         {/* Background Decorations */}
//         <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-72 w-72 rounded-full bg-[#E9BD83]/15 blur-3xl" />
//         <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#D99A52]/15 blur-3xl" />

//         {/* Main Container */}
//         <div className="mx-auto grid min-h-[calc(100svh-88px)] max-w-[1300px] items-center gap-5 px-5 py-5 lg:grid-cols-2 lg:gap-6 lg:px-10 lg:py-2">

//           {/* LEFT CONTENT */}
//           <div className="relative z-10 flex max-w-[620px] flex-col items-center text-center">

//             {/* Main Heading - Marathi Yatra One Calligraphy Font */}
//             <h1
//               className={`mb-2.5 font-extrabold tracking-tight ${
//                 isMarathi
//                   ? "font-['Yatra_One'] text-[28px] leading-[1.5] sm:text-[35px] lg:text-[40px]"
//                   : "text-[32px] leading-[1.12] sm:text-[40px] lg:text-[46px]"
//               }`}
//               style={{ color: "#3A2015" }}
//             >
//               {isMarathi ? (
//                 <>
//                   <span className="block" style={{ color: "#3A2015" }}>
//                     आपल्या श्रद्धेसाठी
//                   </span>
//                   <span
//                     className="block"
//                     style={{
//                       background: "linear-gradient(to right, #934B1D, #C17A2E)",
//                       WebkitBackgroundClip: "text",
//                       WebkitTextFillColor: "transparent",
//                       color: "#934B1D",
//                       paddingBottom: "6px",
//                     }}
//                   >
//                     योग्य पूजा,
//                   </span>
//                   <span className="block" style={{ color: "#3A2015" }}>
//                     आता एका क्लिकवर.
//                   </span>
//                 </>
//               ) : (
//                 <>
//                   <span className="block" style={{ color: "#3A2015" }}>
//                     Book Your
//                   </span>
//                   <span
//                     className="block"
//                     style={{
//                       background: "linear-gradient(to right, #934B1D, #C17A2E)",
//                       WebkitBackgroundClip: "text",
//                       WebkitTextFillColor: "transparent",
//                       color: "#934B1D",
//                     }}
//                   >
//                     Pooja with
//                   </span>
//                   <span className="block" style={{ color: "#3A2015" }}>
//                     My Guruji.
//                   </span>
//                 </>
//               )}
//             </h1>

//             {/* Description */}
//             <p
//               className={`mb-3 max-w-[450px] text-center text-[13px] font-semibold leading-[1.65] sm:text-[14.5px] ${
//                 isMarathi ? "font-['Mukta']" : ""
//               }`}
//               style={{ color: "#4F3A2C" }}
//             >
//               {isMarathi
//                 ? "सत्यनारायण पूजा, वास्तुशांती, गणेश पूजा आणि इतर धार्मिक विधींसाठी गुरुजींकडे सहजपणे पूजा बुक करा."
//                 : "From Satyanarayan Pooja to Vastu Shanti and other traditional rituals, book your required pooja with Guruji easily."}
//             </p>

//             {/* Action Buttons */}
//             <div className="flex flex-wrap items-center justify-center gap-3">
//               <a
//                 href="#booking"
//                 className={`group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#A05D22] to-[#B87532] px-3.5 py-1.5 text-[12px] font-bold text-white shadow-[0_3px_10px_rgba(160,93,34,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_14px_rgba(160,93,34,0.32)] ${
//                   isMarathi ? "font-['Mukta']" : ""
//                 }`}
//               >
//                 <CalendarDays size={13} />
//                 {isMarathi ? "ॲप डाउनलोड करा" : "Download App"}
//                 <ArrowRight
//                   size={12}
//                   className="transition-transform duration-300 group-hover:translate-x-0.5"
//                 />
//               </a>

//               <a
//                 href="#services"
//                 className={`inline-flex items-center gap-1.5 rounded-full border border-[#C49A60] bg-[#FFFCF7] px-3.5 py-1.5 text-[12px] font-bold shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A05D22] hover:bg-white hover:shadow-md ${
//                   isMarathi ? "font-['Mukta']" : ""
//                 }`}
//                 style={{ color: "#4A2E1E" }}
//               >
//                 {isMarathi ? "सर्व पूजा पहा" : "Explore Poojas"}
//                 <ArrowRight size={12} />
//               </a>
//             </div>

//             {/* Feature Highlights */}
//             <div className="mt-4 w-full grid grid-cols-3 gap-2 border-t border-[#DCC8AE] pt-3.5">
//               {highlights.map((item, index) => {
//                 const Icon = item.icon;
//                 return (
//                   <div
//                     key={index}
//                     className="group flex flex-col items-center gap-1.5 rounded-lg p-1.5 text-center transition-all duration-300 hover:bg-[#FFFCF7]/90 sm:p-2"
//                   >
//                     <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#D4B477] bg-[#F3E0C8] text-[#934B1D] shadow-sm transition-all duration-300 group-hover:bg-[#A05D22] group-hover:text-white">
//                       <Icon size={16} strokeWidth={2.2} />
//                     </div>
//                     <div>
//                       <p
//                         className={`text-[11px] font-extrabold leading-tight sm:text-[12px] ${
//                           isMarathi ? "font-['Mukta']" : ""
//                         }`}
//                         style={{ color: "#42291F" }}
//                       >
//                         {item.title}
//                       </p>
//                       <p
//                         className={`mt-0.5 text-[9px] font-medium leading-tight sm:text-[10px] ${
//                           isMarathi ? "font-['Mukta']" : ""
//                         }`}
//                         style={{ color: "#5E4838" }}
//                       >
//                         {item.desc}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* RIGHT VISUAL */}
//           <div className="relative mx-auto w-full max-w-[340px] lg:max-w-[350px]">

//             {/* Decorative Outer Circle */}
//             <div className="absolute -inset-3 rounded-[48%_48%_20px_20px] border border-[#D4B477]/50" />

//             {/* Main Image Card */}
//             <div className="relative overflow-hidden rounded-[200px_200px_24px_24px] border-[7px] border-white bg-gradient-to-b from-[#F6E5D0] to-[#EBD1B2] shadow-[0_20px_50px_rgba(107,70,51,0.16)]">
//               <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden">

//                 {/* Background Glow */}
//                 <div className="absolute h-[280px] w-[280px] rounded-full bg-[#DCA75D]/20 blur-3xl" />

//                 {/* Decorative Rings */}
//                 <div className="absolute h-[270px] w-[270px] rounded-full border border-[#B78348]/20" />
//                 <div className="absolute h-[225px] w-[225px] rounded-full border border-[#B78348]/30" />
//                 <div className="absolute h-[185px] w-[185px] rounded-full border border-[#B78348]/20" />

//                 {/* Central Content */}
//                 <div className="relative z-10 flex flex-col items-center px-5 text-center">
//                   <div className="mb-3 flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#C49A60] bg-gradient-to-br from-[#FFF7E8] to-[#F1D7B2] shadow-[0_10px_35px_rgba(107,70,51,0.12)] sm:h-32 sm:w-32">
//                     <div className="flex h-[85%] w-[85%] items-center justify-center rounded-full border border-[#D4B477]/60">
//                       <span className="font-['Mukta'] text-7xl font-extrabold text-[#A05D22]">
//                         ॐ
//                       </span>
//                     </div>
//                   </div>

//                   {/* फक्त सुवर्ण रेषा - Sparkles काढले */}
//                   <div className="mb-2 flex items-center gap-2">
//                     <span className="h-px w-7 bg-[#B78348]" />
//                     <span className="h-1.5 w-1.5 rounded-full bg-[#B78348]" />
//                     <span className="h-px w-7 bg-[#B78348]" />
//                   </div>

//                   <h2
//                     className="font-['Mukta'] text-2xl font-extrabold sm:text-3xl"
//                     style={{ color: "#4A2E1E" }}
//                   >
//                     {isMarathi ? "शुभ पूजा" : "Sacred Pooja"}
//                   </h2>

//                   <p
//                     className="mt-2 text-[10px] font-bold tracking-[2px] sm:text-xs"
//                     style={{ color: "#5E4838" }}
//                   >
//                     {isMarathi
//                       ? "श्रद्धा • भक्ती • परंपरा"
//                       : "FAITH • DEVOTION • TRADITION"}
//                   </p>

//                   <div className="mt-4 flex items-center gap-2 rounded-full border border-[#D4B477]/60 bg-[#FFFCF7]/80 px-4 py-2">
//                     <Flower2 size={15} className="text-[#A05D22]" />
//                     <span
//                       className="text-[11px] font-semibold"
//                       style={{ color: "#553729" }}
//                     >
//                       {isMarathi
//                         ? "परंपरेचा सुंदर संगम"
//                         : "Celebrate Every Tradition"}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Hero;


// import {
//   ArrowRight,
//   CalendarDays,
//   Flower2,
//   ShieldCheck,
// } from "lucide-react";

// import { useLanguage } from "../LanguageContext";
// import { DOWNLOAD_LINK } from "../siteConfig";
// import heroBg from "../assets/guruji-hero-bg.png";
// import heroLogo from "../assets/guruji-hero-logo.png";

// const Hero = () => {
//   const { language } = useLanguage();
//   const isMarathi = language === "mr";

//   const highlights = [
//     {
//       icon: CalendarDays,
//       title: isMarathi ? "थेट तारीख उपलब्धता" : "Live Date Availability",
//       desc: isMarathi ? "तुमचा मुहूर्त स्लॉट निवडा" : "Pick Your Muhurat Slot",
//     },
//     {
//       icon: Flower2,
//       title: isMarathi ? "शुल्क व अनुभवाची तुलना करा" : "Compare Fees & Experience",
//       desc: isMarathi ? "पारदर्शक दक्षिणा" : "Transparent Dakshina",
//     },
//     {
//       icon: ShieldCheck,
//       title: isMarathi ? "पडताळणी केलेले स्थानिक गुरुजी" : "Verified Local Gurujis",
//       desc: isMarathi ? "बुकिंगनंतर चॅट व कॉल" : "Chat & Call After Booking",
//     },
//   ];

//   return (
//     <main>
//       <section
//         id="home"
//         className="relative isolate min-h-[calc(100svh-88px)] overflow-hidden bg-[#FFF4E5] bg-center bg-no-repeat"
//         style={{
//           backgroundImage: `url(${heroBg})`,
//           backgroundSize: "100% 100%",
//         }}
//       >
//         {/* Background Overlay */}
//         <div className="pointer-events-none absolute inset-0 -z-10 bg-[#FFF8ED]/30" />

//         {/* Background Decorations */}
//         <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-72 w-72 rounded-full bg-[#E9BD83]/15 blur-3xl" />
//         <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#D99A52]/15 blur-3xl" />

//         {/* Main Container */}
//         <div className="mx-auto grid min-h-[calc(100svh-88px)] max-w-[1300px] items-center gap-5 px-5 py-5 lg:grid-cols-2 lg:gap-6 lg:px-10 lg:py-2">

//           {/* LEFT CONTENT */}
//           <div className="relative z-10 flex max-w-[620px] flex-col items-center text-center lg:translate-x-8">

//             {/* Main Heading */}
//             <h1
//               className={`mb-2.5 font-extrabold tracking-tight ${
//                 isMarathi
//                   ? "font-['Yatra_One'] !text-[30px] leading-[1.5] sm:!text-[38px] lg:!text-[46px]"
//                   : "!text-[30px] leading-[1.12] sm:!text-[38px] lg:!text-[46px]"
//               }`}
//               style={{ color: "#3A2015" }}
//             >
//               {isMarathi ? "नाशिकमध्ये विश्वासू गुरुजी ऑनलाइन बुक करा." : "Book Trusted Gurujis Online in Nashik."}
//             </h1>

//             {/* Description */}
//             <p
//               className={`mb-3 max-w-[450px] text-center text-[12.5px] font-semibold leading-[1.65] sm:text-[13.5px] ${
//                 isMarathi ? "font-['Mukta']" : ""
//               }`}
//               style={{ color: "#4F3A2C" }}
//             >
//               {isMarathi ? "पडताळणी केलेल्या स्थानिक गुरुजींची तुलना करा, तारखांची थेट उपलब्धता तपासा, पारदर्शक दक्षिणा पहा आणि सत्यनारायण, गृहप्रवेश, वास्तुशांती व त्र्यंबकेश्वर पूजा काही मिनिटांत बुक करा." : "Compare verified local Gurujis, check live date availability, view transparent Dakshina fees, and book Satyanarayan, Griha Pravesh, Vastu Shanti & Trimbakeshwar poojas in minutes."}
//             </p>

//             {/* Action Buttons */}
//             <div className="flex flex-wrap items-center justify-center gap-3">
//               <a
//                 href={DOWNLOAD_LINK}
//                 className={`group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#A05D22] to-[#B87532] px-3.5 py-1.5 text-[12px] font-bold text-white shadow-[0_3px_10px_rgba(160,93,34,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_14px_rgba(160,93,34,0.32)] ${
//                   isMarathi ? "font-['Mukta']" : ""
//                 }`}
//               >
//                 <CalendarDays size={13} />
//                 {isMarathi ? "ॲप डाउनलोड करून बुक करा" : "Download App & Book"}
//                 <ArrowRight
//                   size={12}
//                   className="transition-transform duration-300 group-hover:translate-x-0.5"
//                 />
//               </a>

//               <a
//                 href="#how-it-works"
//                 className={`inline-flex items-center gap-1.5 rounded-full border border-[#C49A60] bg-[#FFFCF7] px-3.5 py-1.5 text-[12px] font-bold shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A05D22] hover:bg-white hover:shadow-md ${
//                   isMarathi ? "font-['Mukta']" : ""
//                 }`}
//                 style={{ color: "#4A2E1E" }}
//               >
//                 {isMarathi ? "कसे काम करते" : "How It Works"}
//                 <ArrowRight size={12} />
//               </a>
//             </div>

//             {/* Feature Highlights */}
//             <div className="relative z-20 mt-4 mb-4 w-full grid grid-cols-3 gap-2 border-t border-[#DCC8AE] pt-3.5">
//               {highlights.map((item, index) => {
//                 const Icon = item.icon;
//                 return (
//                   <div
//                     key={index}
//                     className="group flex flex-col items-center gap-1.5 rounded-lg p-1.5 text-center transition-all duration-300 hover:bg-[#FFFCF7]/90 sm:p-2"
//                   >
//                     <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#D4B477] bg-[#F3E0C8] text-[#934B1D] shadow-sm transition-all duration-300 group-hover:bg-[#A05D22] group-hover:text-white">
//                       <Icon size={16} strokeWidth={2.2} />
//                     </div>
//                     <div>
//                       <p
//                         className={`text-[11px] font-extrabold leading-tight sm:text-[12px] ${
//                           isMarathi ? "font-['Mukta']" : ""
//                         }`}
//                         style={{ color: "#42291F" }}
//                       >
//                         {item.title}
//                       </p>
//                       <p
//                         className={`mt-0.5 text-[9px] font-medium leading-tight sm:text-[10px] ${
//                           isMarathi ? "font-['Mukta']" : ""
//                         }`}
//                         style={{ color: "#5E4838" }}
//                       >
//                         {item.desc}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* RIGHT VISUAL */}
//           <div className="relative mx-auto w-full max-w-[340px] lg:max-w-[350px]">

//             {/* Decorative Outer Circle */}
//             <div className="absolute -inset-3 rounded-[48%_48%_20px_20px] border border-[#D4B477]/50" />

//             {/* Main Image Card */}
//             <div className="relative overflow-hidden rounded-[200px_200px_24px_24px] border-[7px] border-white bg-gradient-to-b from-[#F6E5D0] to-[#EBD1B2] shadow-[0_20px_50px_rgba(107,70,51,0.16)]">
//               <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden">

//                 {/* Background Glow */}
//                 <div className="absolute h-[280px] w-[280px] rounded-full bg-[#DCA75D]/20 blur-3xl" />

//                 {/* Decorative Rings */}
//                 <div className="absolute h-[270px] w-[270px] rounded-full border border-[#B78348]/20" />
//                 <div className="absolute h-[225px] w-[225px] rounded-full border border-[#B78348]/30" />
//                 <div className="absolute h-[185px] w-[185px] rounded-full border border-[#B78348]/20" />

//                 {/* Logo Image and Text */}
//                 <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 pt-4 text-center">
//                   <img
//                     src={heroLogo}
//                     alt={isMarathi ? "माझे गुरुजी लोगो" : "My Guruji logo"}
//                     className="h-[66%] w-full object-contain drop-shadow-[0_12px_20px_rgba(107,70,51,0.18)]"
//                   />

//                   <h2 className="!m-0 !mt-2 font-['Mukta'] !text-2xl !font-extrabold !leading-snug !text-[#4A2E1E] sm:!text-[28px]">
//                     {isMarathi ? "नाशिकचे पडताळणी केलेले गुरुजी" : "Verified Nashik Gurujis"}
//                   </h2>

//                   <p className="!m-0 !mt-1 font-['Mukta'] text-[11px] font-bold tracking-[2px] text-[#8B4A24] sm:text-xs">
//                     {isMarathi ? "अनुभव • शुल्क • अभिप्राय" : "EXPERIENCE • FEES • REVIEWS"}
//                   </p>

//                   <div className="mt-3 flex cursor-default select-none items-center gap-1.5 rounded-md bg-[#F3E0C8] px-3 py-1">
//                     <ShieldCheck size={14} className="text-[#2F6B3A]" />
//                     <span className="text-[11px] font-bold text-[#553729]">
//                       {isMarathi ? "१००% पडताळणी केलेल्या प्रोफाइल" : "100% Verified Profiles"}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Hero;






// import {
//   ArrowRight,
//   CalendarDays,
//   Flower2,
//   ShieldCheck,
// } from "lucide-react";

// import { useLanguage } from "../LanguageContext";
// import { DOWNLOAD_LINK } from "../siteConfig";
// import heroBg from "../assets/guruji-hero-bg.png";
// import heroLogo from "../assets/guruji-hero-logo.png";

// const Hero = () => {
//   const { language } = useLanguage();
//   const isMarathi = language === "mr";

//   const highlights = [
//     {
//       icon: CalendarDays,
//       title: isMarathi ? "थेट तारीख उपलब्धता" : "Live Date Availability",
//       desc: isMarathi ? "तुमचा मुहूर्त स्लॉट निवडा" : "Pick Your Muhurat Slot",
//     },
//     {
//       icon: Flower2,
//       title: isMarathi ? "शुल्क व अनुभवाची तुलना करा" : "Compare Fees & Experience",
//       desc: isMarathi ? "पारदर्शक दक्षिणा" : "Transparent Dakshina",
//     },
//     {
//       icon: ShieldCheck,
//       title: isMarathi ? "पडताळणी केलेले स्थानिक गुरुजी" : "Verified Local Gurujis",
//       desc: isMarathi ? "बुकिंगनंतर चॅट व कॉल" : "Chat & Call After Booking",
//     },
//   ];

//   return (
//     <main>
//       <section
//         id="home"
//         className="relative isolate min-h-[calc(100svh-88px)] overflow-hidden bg-[#FFF4E5] bg-center bg-no-repeat"
//         style={{
//           backgroundImage: `url(${heroBg})`,
//           backgroundSize: "100% 100%",
//         }}
//       >
//         {/* Background Overlay */}
//         <div className="pointer-events-none absolute inset-0 -z-10 bg-[#FFF8ED]/30" />

//         {/* Background Decorations */}
//         <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-72 w-72 rounded-full bg-[#E9BD83]/15 blur-3xl" />
//         <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#D99A52]/15 blur-3xl" />

//         {/* Main Container */}
//         <div className="mx-auto grid min-h-[calc(100svh-88px)] max-w-[1300px] items-center gap-5 px-5 py-5 lg:grid-cols-2 lg:gap-6 lg:px-10 lg:py-2">

//           {/* LEFT CONTENT */}
//           <div className="relative z-10 flex max-w-[620px] flex-col items-center text-center lg:translate-x-8">

//             {/* Main Heading */}
//             <h1
//               className={`mb-2.5 font-extrabold tracking-tight ${
//                 isMarathi
//                   ? "font-['Yatra_One'] !text-[30px] leading-[1.5] sm:!text-[38px] lg:!text-[46px]"
//                   : "!text-[30px] leading-[1.12] sm:!text-[38px] lg:!text-[46px]"
//               }`}
//               style={{ color: "#3A2015" }}
//             >
//               {isMarathi ? "नाशिकमध्ये विश्वासू गुरुजी ऑनलाइन बुक करा." : "Book Trusted Gurujis Online in Nashik."}
//             </h1>

//             {/* Description */}
//             <p
//               className={`mb-3 max-w-[450px] text-center text-[12.5px] font-semibold leading-[1.65] sm:text-[13.5px] ${
//                 isMarathi ? "font-['Mukta']" : ""
//               }`}
//               style={{ color: "#4F3A2C" }}
//             >
//               {isMarathi ? "पडताळणी केलेल्या स्थानिक गुरुजींची तुलना करा, तारखांची थेट उपलब्धता तपासा, पारदर्शक दक्षिणा पहा आणि सत्यनारायण, गृहप्रवेश, वास्तुशांती व त्र्यंबकेश्वर पूजा काही मिनिटांत बुक करा." : "Compare verified local Gurujis, check live date availability, view transparent Dakshina fees, and book Satyanarayan, Griha Pravesh, Vastu Shanti & Trimbakeshwar poojas in minutes."}
//             </p>

//             {/* Action Buttons */}
//             <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
//               <a
//                 href={DOWNLOAD_LINK}
//                 className={`group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#A05D22] to-[#B87532] !px-6 !py-3 text-[12px] font-bold text-white shadow-[0_3px_10px_rgba(160,93,34,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_14px_rgba(160,93,34,0.32)] ${
//                   isMarathi ? "font-['Mukta']" : ""
//                 }`}
//               >
//                 <CalendarDays size={13} />
//                 {isMarathi ? "ॲप डाउनलोड करून बुक करा" : "Download App & Book"}
//                 <ArrowRight
//                   size={12}
//                   className="transition-transform duration-300 group-hover:translate-x-0.5"
//                 />
//               </a>

//               <a
//                 href="#how-it-works"
//                 className={`inline-flex items-center gap-1.5 rounded-full border border-[#C49A60] bg-[#FFFCF7] !px-6 !py-3 text-[12px] font-bold shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A05D22] hover:bg-white hover:shadow-md ${
//                   isMarathi ? "font-['Mukta']" : ""
//                 }`}
//                 style={{ color: "#4A2E1E" }}
//               >
//                 {isMarathi ? "कसे काम करते" : "How It Works"}
//                 <ArrowRight size={12} />
//               </a>
//             </div>

//             {/* Feature Highlights */}
//             <div className="relative z-20 mt-4 mb-4 w-full grid grid-cols-3 gap-2 border-t border-[#DCC8AE] pt-3.5">
//               {highlights.map((item, index) => {
//                 const Icon = item.icon;
//                 return (
//                   <div
//                     key={index}
//                     className="group flex flex-col items-center gap-1.5 rounded-lg p-1.5 text-center transition-all duration-300 hover:bg-[#FFFCF7]/90 sm:p-2"
//                   >
//                     <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#D4B477] bg-[#F3E0C8] text-[#934B1D] shadow-sm transition-all duration-300 group-hover:bg-[#A05D22] group-hover:text-white">
//                       <Icon size={16} strokeWidth={2.2} />
//                     </div>
//                     <div>
//                       <p
//                         className={`text-[11px] font-extrabold leading-tight sm:text-[12px] ${
//                           isMarathi ? "font-['Mukta']" : ""
//                         }`}
//                         style={{ color: "#42291F" }}
//                       >
//                         {item.title}
//                       </p>
//                       <p
//                         className={`mt-0.5 text-[9px] font-medium leading-tight sm:text-[10px] ${
//                           isMarathi ? "font-['Mukta']" : ""
//                         }`}
//                         style={{ color: "#5E4838" }}
//                       >
//                         {item.desc}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* RIGHT VISUAL */}
//           <div className="relative mx-auto w-full max-w-[340px] lg:max-w-[350px]">

//             {/* Decorative Outer Circle */}
//             <div className="absolute -inset-3 rounded-[48%_48%_20px_20px] border border-[#D4B477]/50" />

//             {/* Main Image Card */}
//             <div className="relative overflow-hidden rounded-[200px_200px_24px_24px] border-[7px] border-white bg-gradient-to-b from-[#F6E5D0] to-[#EBD1B2] shadow-[0_20px_50px_rgba(107,70,51,0.16)]">
//               <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden">

//                 {/* Background Glow */}
//                 <div className="absolute h-[280px] w-[280px] rounded-full bg-[#DCA75D]/20 blur-3xl" />

//                 {/* Decorative Rings */}
//                 <div className="absolute h-[270px] w-[270px] rounded-full border border-[#B78348]/20" />
//                 <div className="absolute h-[225px] w-[225px] rounded-full border border-[#B78348]/30" />
//                 <div className="absolute h-[185px] w-[185px] rounded-full border border-[#B78348]/20" />

//                 {/* Logo Image and Text */}
//                 <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 pb-5 pt-4 text-center">
//                   <img
//                     src={heroLogo}
//                     alt={isMarathi ? "माझे गुरुजी लोगो" : "My Guruji logo"}
//                     className="min-h-0 w-full flex-1 object-contain drop-shadow-[0_12px_20px_rgba(107,70,51,0.18)]"
//                   />

//                   <h2 className="!m-0 !mt-2 font-['Mukta'] !text-xl !font-extrabold !leading-snug !text-[#4A2E1E] sm:!text-2xl">
//                     {isMarathi ? "नाशिकचे पडताळणी केलेले गुरुजी" : "Verified Nashik Gurujis"}
//                   </h2>

//                   <p className="!m-0 !mt-1 font-['Mukta'] text-[11px] font-bold tracking-[2px] text-[#8B4A24] sm:text-xs">
//                     {isMarathi ? "अनुभव • शुल्क • अभिप्राय" : "EXPERIENCE • FEES • REVIEWS"}
//                   </p>

//                   <div className="mt-2 flex shrink-0 cursor-default select-none items-center gap-1.5 rounded-md bg-[#F3E0C8] px-3 py-1">
//                     <ShieldCheck size={14} className="text-[#2F6B3A]" />
//                     <span className="text-[11px] font-bold text-[#553729]">
//                       {isMarathi ? "१००% पडताळणी केलेल्या प्रोफाइल" : "100% Verified Profiles"}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Hero;










// import {
//   ArrowRight,
//   CalendarDays,
//   Flower2,
//   ShieldCheck,
// } from "lucide-react";

// import { useLanguage } from "../LanguageContext";
// import heroBg from "../assets/guruji-hero-bg.png";

// const Hero = () => {
//   const { language } = useLanguage();
//   const isMarathi = language === "mr";

//   const highlights = [
//     {
//       icon: CalendarDays,
//       title: isMarathi ? "सोपे बुकिंग" : "Easy Booking",
//       desc: isMarathi ? "सहज गुरुजी नोंदणी" : "Simple Process",
//     },
//     {
//       icon: Flower2,
//       title: isMarathi ? "पारंपरिक गुरुजी" : "Traditional Gurujis",
//       desc: isMarathi ? "विधीनुसार धार्मिक सेवा" : "Authentic Rituals",
//     },
//     {
//       icon: ShieldCheck,
//       title: isMarathi ? "विश्वासार्ह सेवा" : "Trusted Service",
//       desc: isMarathi ? "श्रद्धा आणि विश्वास" : "Faith & Trust",
//     },
//   ];

//   return (
//     <main>
//       <section
//         id="home"
//         className="relative isolate min-h-[calc(100svh-88px)] overflow-hidden bg-[#FFF4E5] bg-center bg-no-repeat"
//         style={{
//           backgroundImage: `url(${heroBg})`,
//           backgroundSize: "100% 100%",
//         }}
//       >
//         {/* Background Overlay */}
//         <div className="pointer-events-none absolute inset-0 -z-10 bg-[#FFF8ED]/30" />

//         {/* Background Decorations */}
//         <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-72 w-72 rounded-full bg-[#E9BD83]/15 blur-3xl" />
//         <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#D99A52]/15 blur-3xl" />

//         {/* Main Container */}
//         <div className="mx-auto grid min-h-[calc(100svh-88px)] max-w-[1300px] items-center gap-5 px-5 py-5 lg:grid-cols-2 lg:gap-6 lg:px-10 lg:py-2">

//           {/* LEFT CONTENT */}
//           <div className="relative z-10 flex max-w-[620px] flex-col items-center text-center">

//             {/* Main Heading */}
//             <h1
//               className={`mb-2.5 font-extrabold tracking-tight ${
//                 isMarathi
//                   ? "font-['Yatra_One'] text-[28px] leading-[1.5] sm:text-[35px] lg:text-[40px]"
//                   : "text-[32px] leading-[1.12] sm:text-[40px] lg:text-[46px]"
//               }`}
//               style={{ color: "#3A2015" }}
//             >
//               {isMarathi ? (
//                 <>
//                   <span className="block" style={{ color: "#3A2015" }}>
//                     आपल्या शुभकार्यासाठी
//                   </span>
//                   <span
//                     className="block"
//                     style={{
//                       background: "linear-gradient(to right, #934B1D, #C17A2E)",
//                       WebkitBackgroundClip: "text",
//                       WebkitTextFillColor: "transparent",
//                       color: "#934B1D",
//                       paddingBottom: "6px",
//                     }}
//                   >
//                     योग्य गुरुजी,
//                   </span>
//                   <span className="block" style={{ color: "#3A2015" }}>
//                     आता एका क्लिकवर.
//                   </span>
//                 </>
//               ) : (
//                 <>
//                   <span className="block" style={{ color: "#3A2015" }}>
//                     Book Your
//                   </span>
//                   <span
//                     className="block"
//                     style={{
//                       background: "linear-gradient(to right, #934B1D, #C17A2E)",
//                       WebkitBackgroundClip: "text",
//                       WebkitTextFillColor: "transparent",
//                       color: "#934B1D",
//                     }}
//                   >
//                     Guruji with
//                   </span>
//                   <span className="block" style={{ color: "#3A2015" }}>
//                     My Guruji.
//                   </span>
//                 </>
//               )}
//             </h1>

//             {/* Description */}
//             <p
//               className={`mb-3 max-w-[450px] text-center text-[13px] font-semibold leading-[1.65] sm:text-[14.5px] ${
//                 isMarathi ? "font-['Mukta']" : ""
//               }`}
//               style={{ color: "#4F3A2C" }}
//             >
//               {isMarathi
//                 ? "सत्यनारायण पूजा, वास्तुशांती, गणेश पूजा आणि इतर धार्मिक विधींसाठी अनुभवी गुरुजी सहजपणे बुक करा."
//                 : "From Satyanarayan Pooja to Vastu Shanti and other traditional rituals, book experienced Gurujis easily."}
//             </p>

//             {/* Action Buttons */}
//             <div className="flex flex-wrap items-center justify-center gap-3">
//               <a
//                 href="#guruji"
//                 className={`group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#A05D22] to-[#B87532] !px-6 !py-3 text-[12px] font-bold text-white shadow-[0_3px_10px_rgba(160,93,34,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_14px_rgba(160,93,34,0.32)] ${
//                   isMarathi ? "font-['Mukta']" : ""
//                 }`}
//               >
//                 <CalendarDays size={13} />
//                 {isMarathi ? "गुरुजी बुक करा" : "Book a Guruji"}
//                 <ArrowRight
//                   size={12}
//                   className="transition-transform duration-300 group-hover:translate-x-0.5"
//                 />
//               </a>

//               <a
//                 href="#guruji"
//                 className={`inline-flex items-center gap-1.5 rounded-full border border-[#C49A60] bg-[#FFFCF7] !px-6 !py-3 text-[12px] font-bold shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A05D22] hover:bg-white hover:shadow-md ${
//                   isMarathi ? "font-['Mukta']" : ""
//                 }`}
//                 style={{ color: "#4A2E1E" }}
//               >
//                 {isMarathi ? "गुरुजी पहा" : "Explore Gurujis"}
//                 <ArrowRight size={12} />
//               </a>
//             </div>

//             {/* Feature Highlights */}
//             <div className="mt-4 w-full grid grid-cols-3 gap-2 border-t border-[#DCC8AE] pt-3.5">
//               {highlights.map((item, index) => {
//                 const Icon = item.icon;
//                 return (
//                   <div
//                     key={index}
//                     className="group flex flex-col items-center gap-1.5 rounded-lg p-1.5 text-center transition-all duration-300 hover:bg-[#FFFCF7]/90 sm:p-2"
//                   >
//                     <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#D4B477] bg-[#F3E0C8] text-[#934B1D] shadow-sm transition-all duration-300 group-hover:bg-[#A05D22] group-hover:text-white">
//                       <Icon size={16} strokeWidth={2.2} />
//                     </div>
//                     <div>
//                       <p
//                         className={`text-[11px] font-extrabold leading-tight sm:text-[12px] ${
//                           isMarathi ? "font-['Mukta']" : ""
//                         }`}
//                         style={{ color: "#42291F" }}
//                       >
//                         {item.title}
//                       </p>
//                       <p
//                         className={`mt-0.5 text-[9px] font-medium leading-tight sm:text-[10px] ${
//                           isMarathi ? "font-['Mukta']" : ""
//                         }`}
//                         style={{ color: "#5E4838" }}
//                       >
//                         {item.desc}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* RIGHT VISUAL */}
//           <div className="relative mx-auto w-full max-w-[340px] lg:max-w-[350px]">

//             {/* Decorative Outer Circle */}
//             <div className="absolute -inset-3 rounded-[48%_48%_20px_20px] border border-[#D4B477]/50" />

//             {/* Main Image Card */}
//             <div className="relative overflow-hidden rounded-[200px_200px_24px_24px] border-[7px] border-white bg-gradient-to-b from-[#F6E5D0] to-[#EBD1B2] shadow-[0_20px_50px_rgba(107,70,51,0.16)]">
//               <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden">

//                 {/* Background Glow */}
//                 <div className="absolute h-[280px] w-[280px] rounded-full bg-[#DCA75D]/20 blur-3xl" />

//                 {/* Decorative Rings */}
//                 <div className="absolute h-[270px] w-[270px] rounded-full border border-[#B78348]/20" />
//                 <div className="absolute h-[225px] w-[225px] rounded-full border border-[#B78348]/30" />
//                 <div className="absolute h-[185px] w-[185px] rounded-full border border-[#B78348]/20" />

//                 {/* Central Content */}
//                 <div className="relative z-10 flex flex-col items-center px-5 text-center">
//                   <div className="mb-3 flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#C49A60] bg-gradient-to-br from-[#FFF7E8] to-[#F1D7B2] shadow-[0_10px_35px_rgba(107,70,51,0.12)] sm:h-32 sm:w-32">
//                     <div className="flex h-[85%] w-[85%] items-center justify-center rounded-full border border-[#D4B477]/60">
//                       <span className="font-['Mukta'] text-7xl font-extrabold text-[#A05D22]">
//                         ॐ
//                       </span>
//                     </div>
//                   </div>

//                   <div className="mb-2 flex items-center gap-2">
//                     <span className="h-px w-7 bg-[#B78348]" />
//                     <span className="h-1.5 w-1.5 rounded-full bg-[#B78348]" />
//                     <span className="h-px w-7 bg-[#B78348]" />
//                   </div>

//                   <h2
//                     className="font-['Mukta'] text-2xl font-extrabold sm:text-3xl"
//                     style={{ color: "#4A2E1E" }}
//                   >
//                     {isMarathi ? "शुभ गुरुजी" : "Sacred Guruji"}
//                   </h2>

//                   <p
//                     className="mt-2 text-[10px] font-bold tracking-[2px] sm:text-xs"
//                     style={{ color: "#5E4838" }}
//                   >
//                     {isMarathi
//                       ? "श्रद्धा • भक्ती • परंपरा"
//                       : "FAITH • DEVOTION • TRADITION"}
//                   </p>

//                   <div className="mt-4 flex items-center gap-2 rounded-full border border-[#D4B477]/60 bg-[#FFFCF7]/80 px-4 py-2">
//                     <Flower2 size={15} className="text-[#A05D22]" />
//                     <span
//                       className="text-[11px] font-semibold"
//                       style={{ color: "#553729" }}
//                     >
//                       {isMarathi
//                         ? "परंपरेचा सुंदर संगम"
//                         : "Celebrate Every Tradition"}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Hero;




// import {
//   ArrowRight,
//   CalendarDays,
//   Flower2,
//   ShieldCheck,
//   Heart,
// } from "lucide-react";

// import { useLanguage } from "../LanguageContext";
// import heroBg from "../assets/guruji-hero-bg.png";

// const Hero = () => {
//   const { language } = useLanguage();
//   const isMarathi = language === "mr";

//   const highlights = [
//     {
//       icon: CalendarDays,
//       title: isMarathi ? "सोपे बुकिंग" : "Easy Booking",
//       desc: isMarathi ? "सहज पूजा नोंदणी" : "Simple Process",
//     },
//     {
//       icon: Flower2,
//       title: isMarathi ? "पारंपरिक पूजा" : "Traditional Poojas",
//       desc: isMarathi ? "विधीनुसार धार्मिक सेवा" : "Authentic Rituals",
//     },
//     {
//       icon: ShieldCheck,
//       title: isMarathi ? "विश्वासार्ह सेवा" : "Trusted Service",
//       desc: isMarathi ? "श्रद्धा आणि विश्वास" : "Faith & Trust",
//     },
//   ];

//   return (
//     <main>
//       <section
//         id="home"
//         className="relative isolate min-h-[calc(100svh-88px)] overflow-hidden bg-[#FFF4E5] bg-center bg-no-repeat"
//         style={{
//           backgroundImage: `url(${heroBg})`,
//           backgroundSize: "100% 100%",
//         }}
//       >
//         {/* Background Overlay */}
//         <div className="pointer-events-none absolute inset-0 -z-10 bg-[#FFF8ED]/30" />

//         {/* Background Decorations */}
//         <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-72 w-72 rounded-full bg-[#E9BD83]/15 blur-3xl" />
//         <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#D99A52]/15 blur-3xl" />

//         {/* Main Container */}
//         <div className="mx-auto grid min-h-[calc(100svh-88px)] max-w-[1300px] items-center gap-5 px-5 py-5 lg:grid-cols-2 lg:gap-6 lg:px-10 lg:py-2">

//           {/* LEFT CONTENT */}
//           <div className="relative z-10 flex max-w-[620px] flex-col items-center text-center">

//             {/* Main Heading - Marathi Yatra One Calligraphy Font */}
//             <h1
//               className={`mb-2.5 font-extrabold tracking-tight ${
//                 isMarathi
//                   ? "font-['Yatra_One'] text-[28px] leading-[1.5] sm:text-[35px] lg:text-[40px]"
//                   : "text-[32px] leading-[1.12] sm:text-[40px] lg:text-[46px]"
//               }`}
//               style={{ color: "#3A2015" }}
//             >
//               {isMarathi ? (
//                 <>
//                   <span className="block" style={{ color: "#3A2015" }}>
//                     आपल्या श्रद्धेसाठी
//                   </span>
//                   <span
//                     className="block"
//                     style={{
//                       background: "linear-gradient(to right, #934B1D, #C17A2E)",
//                       WebkitBackgroundClip: "text",
//                       WebkitTextFillColor: "transparent",
//                       color: "#934B1D",
//                       paddingBottom: "6px",
//                     }}
//                   >
//                     योग्य पूजा,
//                   </span>
//                   <span className="block" style={{ color: "#3A2015" }}>
//                     आता एका क्लिकवर.
//                   </span>
//                 </>
//               ) : (
//                 <>
//                   <span className="block" style={{ color: "#3A2015" }}>
//                     Book Your
//                   </span>
//                   <span
//                     className="block"
//                     style={{
//                       background: "linear-gradient(to right, #934B1D, #C17A2E)",
//                       WebkitBackgroundClip: "text",
//                       WebkitTextFillColor: "transparent",
//                       color: "#934B1D",
//                     }}
//                   >
//                     Pooja with
//                   </span>
//                   <span className="block" style={{ color: "#3A2015" }}>
//                     My Guruji.
//                   </span>
//                 </>
//               )}
//             </h1>

//             {/* Description */}
//             <p
//               className={`mb-3 max-w-[450px] text-center text-[13px] font-semibold leading-[1.65] sm:text-[14.5px] ${
//                 isMarathi ? "font-['Mukta']" : ""
//               }`}
//               style={{ color: "#4F3A2C" }}
//             >
//               {isMarathi
//                 ? "सत्यनारायण पूजा, वास्तुशांती, गणेश पूजा आणि इतर धार्मिक विधींसाठी गुरुजींकडे सहजपणे पूजा बुक करा."
//                 : "From Satyanarayan Pooja to Vastu Shanti and other traditional rituals, book your required pooja with Guruji easily."}
//             </p>

//             {/* Action Buttons */}
//             <div className="flex flex-wrap items-center justify-center gap-3">
//               <a
//                 href="#booking"
//                 className={`group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#A05D22] to-[#B87532] !px-6 !py-3 text-[12px] font-bold text-white shadow-[0_3px_10px_rgba(160,93,34,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_14px_rgba(160,93,34,0.32)] ${
//                   isMarathi ? "font-['Mukta']" : ""
//                 }`}
//               >
//                 <CalendarDays size={13} />
//                 {isMarathi ? "ॲप डाउनलोड करा" : "Download App"}
//                 <ArrowRight
//                   size={12}
//                   className="transition-transform duration-300 group-hover:translate-x-0.5"
//                 />
//               </a>

//               <a
//                 href="#services"
//                 className={`inline-flex items-center gap-1.5 rounded-full border border-[#C49A60] bg-[#FFFCF7] !px-6 !py-3 text-[12px] font-bold shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A05D22] hover:bg-white hover:shadow-md ${
//                   isMarathi ? "font-['Mukta']" : ""
//                 }`}
//                 style={{ color: "#4A2E1E" }}
//               >
//                 {isMarathi ? "सर्व पूजा पहा" : "Explore Poojas"}
//                 <ArrowRight size={12} />
//               </a>
//             </div>

//             {/* Feature Highlights */}
//             <div className="mt-4 w-full grid grid-cols-3 gap-2 border-t border-[#DCC8AE] pt-3.5">
//               {highlights.map((item, index) => {
//                 const Icon = item.icon;
//                 return (
//                   <div
//                     key={index}
//                     className="group flex flex-col items-center gap-1.5 rounded-lg p-1.5 text-center transition-all duration-300 hover:bg-[#FFFCF7]/90 sm:p-2"
//                   >
//                     <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#D4B477] bg-[#F3E0C8] text-[#934B1D] shadow-sm transition-all duration-300 group-hover:bg-[#A05D22] group-hover:text-white">
//                       <Icon size={16} strokeWidth={2.2} />
//                     </div>
//                     <div>
//                       <p
//                         className={`text-[11px] font-extrabold leading-tight sm:text-[12px] ${
//                           isMarathi ? "font-['Mukta']" : ""
//                         }`}
//                         style={{ color: "#42291F" }}
//                       >
//                         {item.title}
//                       </p>
//                       <p
//                         className={`mt-0.5 text-[9px] font-medium leading-tight sm:text-[10px] ${
//                           isMarathi ? "font-['Mukta']" : ""
//                         }`}
//                         style={{ color: "#5E4838" }}
//                       >
//                         {item.desc}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* RIGHT VISUAL */}
//           <div className="relative mx-auto w-full max-w-[340px] lg:max-w-[350px]">

//             {/* Decorative Outer Circle */}
//             <div className="absolute -inset-3 rounded-[48%_48%_20px_20px] border border-[#D4B477]/50" />

//             {/* Main Image Card */}
//             <div className="relative overflow-hidden rounded-[200px_200px_24px_24px] border-[7px] border-white bg-gradient-to-b from-[#F6E5D0] to-[#EBD1B2] shadow-[0_20px_50px_rgba(107,70,51,0.16)]">
//               <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden">

//                 {/* Background Glow */}
//                 <div className="absolute h-[280px] w-[280px] rounded-full bg-[#DCA75D]/20 blur-3xl" />

//                 {/* Decorative Rings */}
//                 <div className="absolute h-[270px] w-[270px] rounded-full border border-[#B78348]/20" />
//                 <div className="absolute h-[225px] w-[225px] rounded-full border border-[#B78348]/30" />
//                 <div className="absolute h-[185px] w-[185px] rounded-full border border-[#B78348]/20" />

//                 {/* Central Content */}
//                 <div className="relative z-10 flex flex-col items-center px-5 text-center">
//                   <div className="mb-3 flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#C49A60] bg-gradient-to-br from-[#FFF7E8] to-[#F1D7B2] shadow-[0_10px_35px_rgba(107,70,51,0.12)] sm:h-32 sm:w-32">
//                     <div className="flex h-[85%] w-[85%] items-center justify-center rounded-full border border-[#D4B477]/60">
//                       <span className="font-['Mukta'] text-7xl font-extrabold text-[#A05D22]">
//                         ॐ
//                       </span>
//                     </div>
//                   </div>

//                   {/* फक्त सुवर्ण रेषा - Sparkles काढले */}
//                   <div className="mb-2 flex items-center gap-2">
//                     <span className="h-px w-7 bg-[#B78348]" />
//                     <span className="h-1.5 w-1.5 rounded-full bg-[#B78348]" />
//                     <span className="h-px w-7 bg-[#B78348]" />
//                   </div>

//                   <h2
//                     className="font-['Mukta'] text-2xl font-extrabold sm:text-3xl"
//                     style={{ color: "#4A2E1E" }}
//                   >
//                     {isMarathi ? "शुभ पूजा" : "Sacred Pooja"}
//                   </h2>

//                   <p
//                     className="mt-2 text-[10px] font-bold tracking-[2px] sm:text-xs"
//                     style={{ color: "#5E4838" }}
//                   >
//                     {isMarathi
//                       ? "श्रद्धा • भक्ती • परंपरा"
//                       : "FAITH • DEVOTION • TRADITION"}
//                   </p>

//                   <div className="mt-4 flex items-center gap-2 rounded-full border border-[#D4B477]/60 bg-[#FFFCF7]/80 px-4 py-2">
//                     <Flower2 size={15} className="text-[#A05D22]" />
//                     <span
//                       className="text-[11px] font-semibold"
//                       style={{ color: "#553729" }}
//                     >
//                       {isMarathi
//                         ? "परंपरेचा सुंदर संगम"
//                         : "Celebrate Every Tradition"}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Hero;


import {
  ArrowRight,
  CalendarDays,
  Flower2,
  ShieldCheck,
} from "lucide-react";

import { useLanguage } from "../LanguageContext";
import { DOWNLOAD_LINK } from "../siteConfig";
import heroBg from "../assets/guruji-hero-bg.png";
import heroLogo from "../assets/guruji-hero-logo.png";

const Hero = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr";

  const highlights = [
    {
      icon: CalendarDays,
      title: isMarathi ? "थेट तारीख उपलब्धता" : "Live Date Availability",
      desc: isMarathi ? "तुमचा मुहूर्त स्लॉट निवडा" : "Pick Your Muhurat Slot",
    },
    {
      icon: Flower2,
      title: isMarathi ? "शुल्क व अनुभवाची तुलना करा" : "Compare Fees & Experience",
      desc: isMarathi ? "पारदर्शक दक्षिणा" : "Transparent Dakshina",
    },
    {
      icon: ShieldCheck,
      title: isMarathi ? "पडताळणी केलेले स्थानिक गुरुजी" : "Verified Local Gurujis",
      desc: isMarathi ? "बुकिंगनंतर चॅट व कॉल" : "Chat & Call After Booking",
    },
  ];

  return (
    <main>
      <section
        id="home"
        className="relative isolate min-h-[calc(100svh-88px)] overflow-hidden bg-[#FFF4E5] bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "100% 100%",
        }}
      >
        {/* Background Overlay */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[#FFF8ED]/30" />

        {/* Background Decorations */}
        <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-72 w-72 rounded-full bg-[#E9BD83]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#D99A52]/15 blur-3xl" />

        {/* Main Container */}
        <div className="mx-auto grid min-h-[calc(100svh-88px)] max-w-[1300px] items-center gap-5 px-5 py-5 lg:grid-cols-2 lg:gap-6 lg:px-10 lg:py-2">

          {/* LEFT CONTENT */}
          <div className="relative z-10 flex max-w-[620px] flex-col items-center text-center lg:translate-x-16">

            {/* Main Heading */}
            <h1
              className={`mb-2.5 font-extrabold tracking-tight ${
                isMarathi
                  ? "font-['Yatra_One'] !text-[30px] leading-[1.5] sm:!text-[38px] lg:!text-[46px]"
                  : "!text-[30px] leading-[1.12] sm:!text-[38px] lg:!text-[46px]"
              }`}
              style={{ color: "#3A2015" }}
            >
              {isMarathi ? "नाशिकमध्ये विश्वासू गुरुजी ऑनलाइन बुक करा." : "Book Trusted Gurujis Online in Nashik."}
            </h1>

            {/* Description */}
            <p
              className={`mb-3 max-w-[450px] text-center text-[12.5px] font-semibold leading-[1.65] sm:text-[13.5px] ${
                isMarathi ? "font-['Mukta']" : ""
              }`}
              style={{ color: "#4F3A2C" }}
            >
              {isMarathi ? "पडताळणी केलेल्या स्थानिक गुरुजींची तुलना करा, तारखांची थेट उपलब्धता तपासा, पारदर्शक दक्षिणा पहा आणि सत्यनारायण, गृहप्रवेश, वास्तुशांती व त्र्यंबकेश्वर पूजा काही मिनिटांत बुक करा." : "Compare verified local Gurujis, check live date availability, view transparent Dakshina fees, and book Satyanarayan, Griha Pravesh, Vastu Shanti & Trimbakeshwar poojas in minutes."}
            </p>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={DOWNLOAD_LINK}
                className={`group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#A05D22] to-[#B87532] !px-6 !py-3 text-[12px] font-bold text-white shadow-[0_3px_10px_rgba(160,93,34,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_14px_rgba(160,93,34,0.32)] ${
                  isMarathi ? "font-['Mukta']" : ""
                }`}
              >
                <CalendarDays size={13} />
                {isMarathi ? "ॲप डाउनलोड करून बुक करा" : "Download App & Book"}
                <ArrowRight
                  size={12}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </a>

              <a
                href="#how-it-works"
                className={`inline-flex items-center gap-1.5 rounded-full border border-[#C49A60] bg-[#FFFCF7] !px-6 !py-3 text-[12px] font-bold shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A05D22] hover:bg-white hover:shadow-md ${
                  isMarathi ? "font-['Mukta']" : ""
                }`}
                style={{ color: "#4A2E1E" }}
              >
                {isMarathi ? "कसे काम करते" : "How It Works"}
                <ArrowRight size={12} />
              </a>
            </div>

            {/* Feature Highlights */}
            <div className="relative z-20 mt-4 mb-4 w-full grid grid-cols-3 gap-2 border-t border-[#DCC8AE] pt-3.5">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="group flex flex-col items-center gap-1.5 rounded-lg p-1.5 text-center transition-all duration-300 hover:bg-[#FFFCF7]/90 sm:p-2"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#D4B477] bg-[#F3E0C8] text-[#934B1D] shadow-sm transition-all duration-300 group-hover:bg-[#A05D22] group-hover:text-white">
                      <Icon size={16} strokeWidth={2.2} />
                    </div>
                    <div>
                      <p
                        className={`text-[11px] font-extrabold leading-tight sm:text-[12px] ${
                          isMarathi ? "font-['Mukta']" : ""
                        }`}
                        style={{ color: "#42291F" }}
                      >
                        {item.title}
                      </p>
                      <p
                        className={`mt-0.5 text-[9px] font-medium leading-tight sm:text-[10px] ${
                          isMarathi ? "font-['Mukta']" : ""
                        }`}
                        style={{ color: "#5E4838" }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative mx-auto w-full max-w-[340px] lg:max-w-[350px]">

            {/* Decorative Outer Circle */}
            <div className="absolute -inset-3 rounded-[48%_48%_20px_20px] border border-[#D4B477]/50" />

            {/* Main Image Card */}
            <div className="relative overflow-hidden rounded-[200px_200px_24px_24px] border-[7px] border-white bg-gradient-to-b from-[#F6E5D0] to-[#EBD1B2] shadow-[0_20px_50px_rgba(107,70,51,0.16)]">
              <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden">

                {/* Background Glow */}
                <div className="absolute h-[280px] w-[280px] rounded-full bg-[#DCA75D]/20 blur-3xl" />

                {/* Decorative Rings */}
                <div className="absolute h-[270px] w-[270px] rounded-full border border-[#B78348]/20" />
                <div className="absolute h-[225px] w-[225px] rounded-full border border-[#B78348]/30" />
                <div className="absolute h-[185px] w-[185px] rounded-full border border-[#B78348]/20" />

                {/* Logo Image and Text */}
                <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 pb-5 pt-4 text-center">
                  <img
                    src={heroLogo}
                    alt={isMarathi ? "माझे गुरुजी लोगो" : "My Guruji logo"}
                    className="min-h-0 w-full flex-1 object-contain drop-shadow-[0_12px_20px_rgba(107,70,51,0.18)]"
                  />

                  <h2 className="!m-0 !mt-2 font-['Mukta'] !text-xl !font-extrabold !leading-snug !text-[#4A2E1E] sm:!text-2xl">
                    {isMarathi ? "नाशिकचे पडताळणी केलेले गुरुजी" : "Verified Nashik Gurujis"}
                  </h2>

                  <p className="!m-0 !mt-1 font-['Mukta'] text-[11px] font-bold tracking-[2px] text-[#8B4A24] sm:text-xs">
                    {isMarathi ? "अनुभव • शुल्क • अभिप्राय" : "EXPERIENCE • FEES • REVIEWS"}
                  </p>

                  <div className="mt-2 flex shrink-0 cursor-default select-none items-center gap-1.5 rounded-md bg-[#F3E0C8] px-3 py-1">
                    <ShieldCheck size={14} className="text-[#2F6B3A]" />
                    <span className="text-[11px] font-bold text-[#553729]">
                      {isMarathi ? "१००% पडताळणी केलेल्या प्रोफाइल" : "100% Verified Profiles"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export default Hero;