// import { CalendarDays, UserCheck, Flower2, ArrowRight, CheckCircle2, Smartphone, CreditCard, Users } from "lucide-react";
// import { useLanguage } from "../LanguageContext";

// const HowItWorks = () => {
//   const { language } = useLanguage();
//   const isMarathi = language === "mr";

//   const steps = [
//     {
//       icon: UserCheck,
//       step: "01",
//       title: isMarathi ? "गुरुजी नोंदणी करा" : "Guruji Registers",
//       desc: isMarathi
//         ? "गुरुजी ॲपवर आपली प्रोफाइल तयार करतात आणि सबस्क्रिप्शन घेतात."
//         : "Gurujis create their profile on the app and take a subscription plan.",
//       points: isMarathi
//         ? ["प्रोफाइल तयार करा", "सबस्क्रिप्शन घ्या"]
//         : ["Create profile", "Take subscription"],
//     },
//     {
//       icon: CalendarDays,
//       step: "02",
//       title: isMarathi ? "भक्त पूजा बुक करतो" : "Devotee Books Pooja",
//       desc: isMarathi
//         ? "युजर आपल्या गरजेनुसार पूजा आणि तारीख निवडून गुरुजी बुक करतो."
//         : "Users select the pooja, date, and book a verified Guruji.",
//       points: isMarathi
//         ? ["पूजा आणि तारीख", "गुरुजी निवड"]
//         : ["Pooja & date", "Choose Guruji"],
//     },
//     {
//       icon: Flower2,
//       step: "03",
//       title: isMarathi ? "पूजा पार पडते आणि कमिशन मिळते" : "Pooja Completed & Commission Earned",
//       desc: isMarathi
//         ? "गुरुजी पूजा पार पाडतात आणि ॲप मालकाला ठरलेला कमिशन मिळतो."
//         : "Guruji performs the pooja and the platform earns a fixed commission.",
//       points: isMarathi
//         ? ["पूजा पूर्ण", "कमिशन मिळणे"]
//         : ["Pooja completed", "Commission earned"],
//     },
//   ];

// //   const roles = [
// //     {
// //       icon: Smartphone,
// //       title: isMarathi ? "युजर ॲप" : "User App",
// //       desc: isMarathi
// //         ? "भक्तांसाठी सोपे बुकिंग आणि गुरुजी शोधण्यासाठी."
// //         : "Easy booking and Guruji discovery for devotees.",
// //     },
// //     {
// //       icon: Users,
// //       title: isMarathi ? "गुरुजी ॲप" : "Guruji App",
// //       desc: isMarathi
// //         ? "गुरुजींसाठी प्रोफाइल, सबस्क्रिप्शन आणि नवीन ग्राहक."
// //         : "Profile, subscriptions, and new customers for Gurujis.",
// //     },
// //     {
// //       icon: CreditCard,
// //       title: isMarathi ? "कमिशन मॉडेल" : "Commission Model",
// //       desc: isMarathi
// //         ? "प्रत्येक बुकिंगमधून ॲप मालकाला ठरलेला वाटा."
// //         : "A fixed share for the app owner from every booking.",
// //     },
// //   ];

//   return (
//     <section id="how-it-works" className="relative overflow-hidden bg-[#FFF9EF] px-5 py-16 lg:px-10 lg:py-20">
//       {/* Background Decorations */}
//       <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#D4B477]/12 blur-3xl" />
//       <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#A05D22]/6 blur-3xl" />

//       <div className="relative z-10 mx-auto max-w-[1200px]">
//         <div className="mx-auto mb-12 flex max-w-[750px] flex-col items-center justify-center text-center">
//           <div
//             className={`mb-3 inline-flex items-center justify-center gap-2 text-[13px] font-bold tracking-wider text-[#A05D22] ${
//               isMarathi ? "font-['Mukta']" : ""
//             }`}
//           >
//             <span className="h-px w-7 bg-[#D4B477]" />
//             {isMarathi ? "कसे काम करते" : "HOW IT WORKS"}
//             <span className="h-px w-7 bg-[#D4B477]" />
//           </div>

//           <h2
//             className={`mb-3 text-center font-extrabold ${
//               isMarathi
//                 ? "font-['Yatra_One'] text-[26px] leading-[1.45] sm:text-[32px] lg:text-[36px]"
//                 : "text-[30px] leading-tight sm:text-[36px] lg:text-[40px]"
//             }`}
//             style={{ color: "#3A2015" }}
//           >
//             {isMarathi ? (
//               <>
//                 <span className="block">गुरुजी आणि भक्त यांचा</span>
//                 <span className="block" style={{ color: "#A05D22" }}>
//                   विश्वासार्ह सेतू.
//                 </span>
//               </>
//             ) : (
//               <>
//                 <span className="block">A Trusted Bridge Between</span>
//                 <span className="block" style={{ color: "#A05D22" }}>
//                   Gurujis and Devotees.
//                 </span>
//               </>
//             )}
//           </h2>

//           <p
//             className={`mx-auto max-w-[580px] text-[14px] font-semibold leading-[1.7] sm:text-[15px] ${
//               isMarathi ? "font-['Mukta']" : ""
//             }`}
//             style={{ color: "#3A2015" }}
//           >
//             {isMarathi
//               ? "आम्ही गुरुजींना त्यांच्या सेवेसाठी ग्राहक आणि भक्तांना योग्य गुरुजी मिळवून देतो."
//               : "We connect Gurujis with devotees and help them grow their pooja services through our mobile app."}
//           </p>
//         </div>

//         {/* 3 Steps */}
//         <div className="relative grid gap-6 md:grid-cols-3">
//           <div className="pointer-events-none absolute left-[16%] right-[16%] top-[58px] hidden h-[2px] bg-gradient-to-r from-transparent via-[#D4B477] to-transparent md:block" />

//           {steps.map((item, index) => {
//             const Icon = item.icon;
//             return (
//               <div
//                 key={index}
//                 className="group relative rounded-2xl border border-[#EADBC8] bg-white p-6 text-center shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#D4B477] hover:shadow-[0_18px_45px_rgba(107,70,51,0.12)]"
//               >
//                 <div className="relative mx-auto mb-4">
//                   <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-[#D4B477] bg-[#F3E0C8] text-[#934B1D] shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[#A05D22] group-hover:text-white">
//                     <Icon size={26} strokeWidth={2} />
//                   </div>
//                   <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#A05D22] text-[10px] font-bold text-white shadow">
//                     {index + 1}
//                   </span>
//                 </div>

//                 <span className={`text-[11px] font-bold tracking-widest text-[#A05D22] ${isMarathi ? "font-['Mukta']" : ""}`}>
//                   {isMarathi ? `स्टेप ${item.step}` : `STEP ${item.step}`}
//                 </span>

//                 <h3 className={`mt-1.5 text-[17px] font-bold sm:text-[19px] ${isMarathi ? "font-['Mukta']" : ""}`} style={{ color: "#3A2015" }}>
//                   {item.title}
//                 </h3>

//                 <p className={`mt-2 text-[13px] font-medium leading-[1.65] sm:text-[14px] ${isMarathi ? "font-['Mukta']" : ""}`} style={{ color: "#5E4838" }}>
//                   {item.desc}
//                 </p>

//                 <ul className="mt-4 space-y-1.5 text-left">
//                   {item.points.map((point, i) => (
//                     <li key={i} className={`flex items-center gap-1.5 text-[12px] font-medium text-[#6B4633] ${isMarathi ? "font-['Mukta']" : ""}`}>
//                       <CheckCircle2 size={14} className="shrink-0 text-[#A05D22]" />
//                       {point}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             );
//           })}
//         </div>

//         {/* Business Model Cards (Roles) */}
//         {/* <div className="mt-10 grid gap-5 md:grid-cols-3">
//           {roles.map((role, idx) => {
//             const Icon = role.icon;
//             return (
//               <div key={idx} className="flex items-start gap-4 rounded-xl border border-[#EADBC8] bg-white/80 p-5 shadow-sm">
//                 <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D4B477] bg-[#F3E0C8] text-[#A05D22]">
//                   <Icon size={20} />
//                 </div>
//                 <div>
//                   <h4 className={`text-[15px] font-bold ${isMarathi ? "font-['Mukta']" : ""}`} style={{ color: "#3A2015" }}>
//                     {role.title}
//                   </h4>
//                   <p className={`mt-1 text-[12.5px] leading-[1.6] ${isMarathi ? "font-['Mukta']" : ""}`} style={{ color: "#5E4838" }}>
//                     {role.desc}
//                   </p>
//                 </div>
//               </div>
//             );
//           })}
//         </div> */}

//         <div className="mt-10 flex justify-center">
//           <a
//             href="#guruji-profiles"
//             className={`group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A05D22] to-[#B87532] px-6 py-3 text-[13px] font-bold text-white shadow-[0_6px_16px_rgba(160,93,34,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(160,93,34,0.35)] ${
//               isMarathi ? "font-['Mukta']" : ""
//             }`}
//           >
//             {isMarathi ? "गुरुजी शोधा" : "Find a Guruji"}
//             <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HowItWorks;





import { CalendarDays, UserCheck, Flower2, ArrowRight, CheckCircle2, Smartphone, CreditCard, Users } from "lucide-react";
import { useLanguage } from "../LanguageContext";

const HowItWorks = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr";

  const steps = [
    {
      icon: UserCheck,
      step: "01",
      title: isMarathi ? "गुरुजी नोंदणी करा" : "Guruji Registers",
      desc: isMarathi
        ? "गुरुजी ॲपवर आपली प्रोफाइल तयार करतात आणि सबस्क्रिप्शन घेतात."
        : "Gurujis create their profile on the app and take a subscription plan.",
      points: isMarathi
        ? ["प्रोफाइल तयार करा", "सबस्क्रिप्शन घ्या"]
        : ["Create profile", "Take subscription"],
    },
    {
      icon: CalendarDays,
      step: "02",
      title: isMarathi ? "भक्त पूजा बुक करतो" : "Devotee Books Pooja",
      desc: isMarathi
        ? "युजर आपल्या गरजेनुसार पूजा आणि तारीख निवडून गुरुजी बुक करतो."
        : "Users select the pooja, date, and book a verified Guruji.",
      points: isMarathi
        ? ["पूजा आणि तारीख", "गुरुजी निवड"]
        : ["Pooja & date", "Choose Guruji"],
    },
    {
      icon: Flower2,
      step: "03",
      title: isMarathi ? "पूजा पार पडते आणि कमिशन मिळते" : "Pooja Completed & Commission Earned",
      desc: isMarathi
        ? "गुरुजी पूजा पार पाडतात आणि ॲप मालकाला ठरलेला कमिशन मिळतो."
        : "Guruji performs the pooja and the platform earns a fixed commission.",
      points: isMarathi
        ? ["पूजा पूर्ण", "कमिशन मिळणे"]
        : ["Pooja completed", "Commission earned"],
    },
  ];

//   const roles = [
//     {
//       icon: Smartphone,
//       title: isMarathi ? "युजर ॲप" : "User App",
//       desc: isMarathi
//         ? "भक्तांसाठी सोपे बुकिंग आणि गुरुजी शोधण्यासाठी."
//         : "Easy booking and Guruji discovery for devotees.",
//     },
//     {
//       icon: Users,
//       title: isMarathi ? "गुरुजी ॲप" : "Guruji App",
//       desc: isMarathi
//         ? "गुरुजींसाठी प्रोफाइल, सबस्क्रिप्शन आणि नवीन ग्राहक."
//         : "Profile, subscriptions, and new customers for Gurujis.",
//     },
//     {
//       icon: CreditCard,
//       title: isMarathi ? "कमिशन मॉडेल" : "Commission Model",
//       desc: isMarathi
//         ? "प्रत्येक बुकिंगमधून ॲप मालकाला ठरलेला वाटा."
//         : "A fixed share for the app owner from every booking.",
//     },
//   ];

  return (
    <section id="how-it-works" className="relative overflow-hidden bg-[#FFF9EF] px-5 py-16 lg:px-10 lg:py-20">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#D4B477]/12 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#A05D22]/6 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        <div className="mx-auto mb-12 flex max-w-[750px] flex-col items-center justify-center text-center">
          <div
            className={`mb-3 inline-flex items-center justify-center gap-2 text-[13px] font-bold tracking-wider text-[#A05D22] ${
              isMarathi ? "font-['Mukta']" : ""
            }`}
          >
            <span className="h-px w-7 bg-[#D4B477]" />
            {isMarathi ? "कसे काम करते" : "HOW IT WORKS"}
            <span className="h-px w-7 bg-[#D4B477]" />
          </div>

          <h2
            className={`mb-3 text-center font-extrabold ${
              isMarathi
                ? "font-['Yatra_One'] text-[26px] leading-[1.45] sm:text-[32px] lg:text-[36px]"
                : "text-[30px] leading-tight sm:text-[36px] lg:text-[40px]"
            }`}
            style={{ color: "#3A2015" }}
          >
            {isMarathi ? (
              <>
                <span className="block">गुरुजी आणि भक्त यांचा</span>
                <span className="block" style={{ color: "#A05D22" }}>
                  विश्वासार्ह सेतू.
                </span>
              </>
            ) : (
              <>
                <span className="block">A Trusted Bridge Between</span>
                <span className="block" style={{ color: "#A05D22" }}>
                  Gurujis and Devotees.
                </span>
              </>
            )}
          </h2>

          <p
            className={`mx-auto max-w-[580px] text-[14px] font-semibold leading-[1.7] sm:text-[15px] ${
              isMarathi ? "font-['Mukta']" : ""
            }`}
            style={{ color: "#3A2015" }}
          >
            {isMarathi
              ? "आम्ही गुरुजींना त्यांच्या सेवेसाठी ग्राहक आणि भक्तांना योग्य गुरुजी मिळवून देतो."
              : "We connect Gurujis with devotees and help them grow their pooja services through our mobile app."}
          </p>
        </div>

        {/* 3 Steps */}
        <div className="relative grid gap-6 md:grid-cols-3">
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-[58px] hidden h-[2px] bg-gradient-to-r from-transparent via-[#D4B477] to-transparent md:block" />

          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative rounded-2xl border border-[#EADBC8] bg-white p-6 text-center shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#D4B477] hover:shadow-[0_18px_45px_rgba(107,70,51,0.12)]"
              >
                <div className="relative mx-auto mb-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-[#D4B477] bg-[#F3E0C8] text-[#934B1D] shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[#A05D22] group-hover:text-white">
                    <Icon size={26} strokeWidth={2} />
                  </div>
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#A05D22] text-[10px] font-bold text-white shadow">
                    {index + 1}
                  </span>
                </div>

                <span className={`text-[11px] font-bold tracking-widest text-[#A05D22] ${isMarathi ? "font-['Mukta']" : ""}`}>
                  {isMarathi ? `स्टेप ${item.step}` : `STEP ${item.step}`}
                </span>

                <h3 className={`mt-1.5 text-[17px] font-bold sm:text-[19px] ${isMarathi ? "font-['Mukta']" : ""}`} style={{ color: "#3A2015" }}>
                  {item.title}
                </h3>

                <p className={`mt-2 text-[13px] font-medium leading-[1.65] sm:text-[14px] ${isMarathi ? "font-['Mukta']" : ""}`} style={{ color: "#5E4838" }}>
                  {item.desc}
                </p>

                <ul className="mt-4 space-y-1.5 text-left">
                  {item.points.map((point, i) => (
                    <li key={i} className={`flex items-center gap-1.5 text-[12px] font-medium text-[#6B4633] ${isMarathi ? "font-['Mukta']" : ""}`}>
                      <CheckCircle2 size={14} className="shrink-0 text-[#A05D22]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Business Model Cards (Roles) */}
        {/* <div className="mt-10 grid gap-5 md:grid-cols-3">
          {roles.map((role, idx) => {
            const Icon = role.icon;
            return (
              <div key={idx} className="flex items-start gap-4 rounded-xl border border-[#EADBC8] bg-white/80 p-5 shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D4B477] bg-[#F3E0C8] text-[#A05D22]">
                  <Icon size={20} />
                </div>
                <div>
                  <h4 className={`text-[15px] font-bold ${isMarathi ? "font-['Mukta']" : ""}`} style={{ color: "#3A2015" }}>
                    {role.title}
                  </h4>
                  <p className={`mt-1 text-[12.5px] leading-[1.6] ${isMarathi ? "font-['Mukta']" : ""}`} style={{ color: "#5E4838" }}>
                    {role.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div> */}

        <div className="mt-10 flex justify-center">
          <a
            href="#services"
            className={`group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A05D22] to-[#B87532] px-6 py-3 text-[13px] font-bold text-white shadow-[0_6px_16px_rgba(160,93,34,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(160,93,34,0.35)] ${
              isMarathi ? "font-['Mukta']" : ""
            }`}
          >
            {isMarathi ? "गुरुजी शोधा" : "Find a Guruji"}
            <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;