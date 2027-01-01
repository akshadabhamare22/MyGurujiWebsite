// import {
//   ArrowUpRight,
//   Phone,
//   Mail,
//   MapPin,
//   Heart,
//   Smartphone,
//   Users,
//   CreditCard,
//   ArrowRight,
// } from "lucide-react";

// import { useLanguage } from "../LanguageContext";
// import { WHATSAPP_NUMBER, PHONE_DISPLAY } from "../siteConfig";
// import appLogo from "../assets/guruji-navbar-logo.png";

// const Footer = () => {
//   const { language } = useLanguage();
//   const isMarathi = language === "mr";

//   const marathiFont = isMarathi ? "font-['Mukta']" : "";
//   const marathiHeading = isMarathi ? "font-['Mukta'] leading-[1.4]" : "";

//   const quickLinks = [
//     { label: isMarathi ? "मुख्यपृष्ठ" : "Home", href: "#home" },
//     { label: isMarathi ? "आमच्याबद्दल" : "About Us", href: "#about" },
//     {
//       label: isMarathi ? "कसे काम करते" : "How It Works",
//       href: "#how-it-works",
//     },
//     { label: isMarathi ? "सेवा" : "Services", href: "#services" },
//     {
//       label: isMarathi ? "ॲप झलक" : "App Preview",
//       href: "#app-showcase",
//     },
//     { label: isMarathi ? "संपर्क" : "Contact", href: "#contact" },
//   ];

//   const platformFeatures = [
//     {
//       icon: Smartphone,
//       label: isMarathi ? "युजर ॲप" : "User App",
//       href: "#app-showcase",
//     },
//     {
//       icon: Users,
//       label: isMarathi ? "गुरुजी ॲप" : "Guruji App",
//       href: "#app-showcase",
//     },
//     {
//       icon: CreditCard,
//       label: isMarathi ? "कसे काम करते" : "How It Works",
//       href: "#how-it-works",
//     },
//   ];

//   const socialLinks = [
//     {
//       name: "Facebook",
//       href: "https://facebook.com",
//       icon: (
//         <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
//           <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v2h-3v3.2h3V21h3.9z" />
//         </svg>
//       ),
//     },
//     {
//       name: "Instagram",
//       href: "https://www.instagram.com/myguruji_nashik?jplx=eXh3b2g0M3I5bmd1&utm_source=qr",
//       icon: (
//         <svg
//           viewBox="0 0 24 24"
//           width="14"
//           height="14"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="1.8"
//         >
//           <rect x="3" y="3" width="18" height="18" rx="5" />
//           <circle cx="12" cy="12" r="4" />
//           <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
//         </svg>
//       ),
//     },
//     {
//       name: "YouTube",
//       href: "https://www.youtube.com/@Myguruji-c5c",
//       icon: (
//         <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
//           <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.5 12a31 31 0 0 0-.5-4.8ZM9.7 15.3V8.7l5.8 3.3-5.8 3.3Z" />
//         </svg>
//       ),
//     },
//   ];

//   return (
//     <footer
//       className="relative w-full overflow-hidden text-[#F8EBDD]"
//       style={{ backgroundColor: "#3A241A" }}
//     >
//       {/* Decorative Element */}
//       <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#D4B477]/10" />

//       <div className="relative mx-auto w-full max-w-7xl px-5 py-7 sm:px-8 sm:py-8 md:px-10 lg:px-12">
//         {/* Main Footer Grid */}
//         <div className="grid grid-cols-1 gap-8 border-b border-[#D4B477]/20 pb-7 text-left sm:grid-cols-2 sm:gap-x-8 sm:gap-y-8 lg:grid-cols-4 lg:gap-8">          {/* Brand Column */}
//           <div className="min-w-0">
//             <a href="#home" className="mb-3 inline-flex items-center gap-2">
//               <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#FFF4E5]">
//                 <img
//                   src={appLogo}
//                   alt="My Guruji Logo"
//                   className="h-full w-full object-contain"
//                 />
//               </div>

//               <div>
//                 <h2
//                   className={`text-lg font-bold leading-[1.4] !text-white ${isMarathi ? "logo-mr" : "logo-en"
//                     }`}
//                 >
//                   {isMarathi ? "माझे गुरुजी" : "My Guruji"}
//                 </h2>
//                 <p className="text-[8px] leading-tight tracking-[1.5px] text-[#D6C3B2]">
//                   {isMarathi
//                     ? "श्रद्धा • सेवा • संस्कार"
//                     : "FAITH • SERVICE • TRADITION"}
//                 </p>
//               </div>
//             </a>

//             <p
//               className={`max-w-sm text-xs font-medium leading-relaxed text-[#D6C3B2] ${marathiFont}`}
//             >
//               {isMarathi
//                 ? "माझे गुरुजी नाशिकमधील कुटुंबांना ऑनलाइन पूजा बुकिंग, पारदर्शक शुल्क तुलना आणि थेट तारीख उपलब्धतेसाठी पडताळणी केलेल्या गुरुजींशी जोडते."
//                 : "My Guruji connects Nashik families with verified Gurujis for online pooja booking, transparent fee comparison, and live date availability."}
//             </p>

//             {/* Social Links */}
//             <div className="mt-4 flex items-center gap-3">
//               {socialLinks.map((social) => (
//                 <a
//                   key={social.name}
//                   href={social.href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   aria-label={social.name}
//                   className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4B477]/30 text-[#E8C994] transition-all duration-300 hover:border-[#D4B477] hover:bg-[#D4B477] hover:text-[#3A241A]"
//                 >
//                   {social.icon}
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Quick Links Column */}
//           <div className="min-w-0">
//             <h3
//               className={`mb-4 text-sm font-bold text-[#F5D9A8] ${marathiHeading}`}
//             >
//               {isMarathi ? "महत्त्वाचे दुवे" : "Quick Links"}
//             </h3>

//             <ul className="space-y-2.5">
//               {quickLinks.map((link) => (
//                 <li key={link.href}>
//                   <a
//                     href={link.href}
//                     className={`group inline-flex items-center gap-2 text-xs font-medium text-[#D6C3B2] transition-colors duration-300 hover:text-[#F5D9A8] ${marathiFont}`}
//                   >
//                     <ArrowRight
//                       size={12}
//                       className="shrink-0 text-[#B98B54] transition-transform duration-300 group-hover:translate-x-1"
//                     />
//                     {link.label}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Platform Model Column */}
//           <div className="min-w-0">
//             <h3
//               className={`mb-4 text-sm font-bold text-[#F5D9A8] ${marathiHeading}`}
//             >
//               {isMarathi ? "आमचे मॉडेल" : "Our Model"}
//             </h3>

//             <ul className="space-y-2.5">
//               {platformFeatures.map((feature) => {
//                 const Icon = feature.icon;
//                 return (
//                   <li key={feature.label}>
//                     <a
//                       href={feature.href}
//                       className={`group inline-flex items-center gap-2 text-xs font-medium text-[#D6C3B2] transition-colors duration-300 hover:text-[#F5D9A8] ${marathiFont}`}
//                     >
//                       <Icon size={13} className="shrink-0 text-[#B98B54]" />
//                       {feature.label}
//                     </a>
//                   </li>
//                 );
//               })}
//             </ul>
//           </div>

//           {/* Contact Column */}
//           <div className="min-w-0 text-left">
//             <h3
//               className={`mb-4 text-sm font-bold text-[#F5D9A8] ${marathiHeading}`}
//             >
//               {isMarathi ? "संपर्क साधा" : "Get In Touch"}
//             </h3>

//             <ul className="space-y-4">
//               {/* Phone */}
//               {PHONE_DISPLAY && (
// <li className="flex items-start gap-3 text-left">
//                 <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4B477]/30 bg-[#D4B477]/10 text-[#D4B477]">
//                   <Phone size={14} />
//                 </div>
//                 <div className="min-w-0 flex-1 text-left">
//                   <p className={`mb-1 text-[10px] text-[#D6C3B2] ${marathiFont}`}>
//                     {isMarathi ? "फोन" : "Phone"}
//                   </p>
//                   <a
//                     href={`tel:+${WHATSAPP_NUMBER}`}
//                     className="block break-all text-xs font-semibold text-[#F1DFCB] hover:text-[#F5D9A8]"
//                   >
//                     {PHONE_DISPLAY}
//                   </a>
//                 </div>
//               </li>
// )}

//               {/* Email */}
//               <li className="flex items-start gap-3 text-left">
//                 <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4B477]/30 bg-[#D4B477]/10 text-[#D4B477]">
//                   <Mail size={14} />
//                 </div>
//                 <div className="min-w-0 flex-1 text-left">
//                   <p className={`mb-1 text-[10px] text-[#D6C3B2] ${marathiFont}`}>
//                     {isMarathi ? "ईमेल" : "Email"}
//                   </p>
//                   <a
//                     href="https://mail.google.com/mail/?view=cm&fs=1&to=myguruji.nashik@gmail.com"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="block break-all text-xs font-semibold text-[#F1DFCB] hover:text-[#F5D9A8]"
//                   >
//                     myguruji.nashik@gmail.com
//                   </a>
//                 </div>
//               </li>

//               {/* Location */}
//               <li className="flex items-start gap-3 text-left">
//                 <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4B477]/30 bg-[#D4B477]/10 text-[#D4B477]">
//                   <MapPin size={14} />
//                 </div>
//                 <div className="min-w-0 flex-1 text-left">
//                   <p className={`mb-1 text-[10px] text-[#D6C3B2] ${marathiFont}`}>
//                     {isMarathi ? "ठिकाण" : "Location"}
//                   </p>
//                   <p className={`text-xs font-semibold text-[#F1DFCB] ${marathiFont}`}>
//                     {isMarathi ? "नाशिक, महाराष्ट्र" : "Nashik, Maharashtra"}
//                   </p>
//                 </div>
//               </li>
//             </ul>

//             <a
//               href="#contact"
//               className={`mt-5 inline-flex items-center gap-2 rounded-full border border-[#D4B477]/50 px-4 py-2 text-xs font-bold text-[#F5D9A8] transition-all duration-300 hover:bg-[#D4B477] hover:text-[#3A241A] ${marathiFont}`}
//             >
//               {isMarathi ? "संपर्क साधा" : "Contact Us"}
//               <ArrowUpRight size={14} />
//             </a>
//           </div>
//         </div>

//         {/* Legal Links */}
//         <div className="flex flex-col items-center justify-between gap-3 border-b border-[#D4B477]/20 py-5 text-center sm:flex-row sm:text-left">
//           <p className={`text-xs font-semibold text-[#D6C3B2] ${marathiFont}`}>
//             {isMarathi ? "कायदेशीर माहिती" : "Legal Information"}
//           </p>

//           <div
//             className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[11px] text-[#D6C3B2] ${marathiFont}`}
//           >
//             <a
//               href="/terms-and-conditions"
//               className="transition-colors hover:text-[#F5D9A8]"
//             >
//               {isMarathi ? "अटी आणि शर्ती" : "Terms & Conditions"}
//             </a>
//             <a
//               href="/privacy-policy"
//               className="transition-colors hover:text-[#F5D9A8]"
//             >
//               {isMarathi ? "गोपनीयता धोरण" : "Privacy Policy"}
//             </a>
//             <a
//               href="/refund-policy"
//               className="transition-colors hover:text-[#F5D9A8]"
//             >
//               {isMarathi ? "परतावा धोरण" : "Refund Policy"}
//             </a>
//             <a
//               href="/delete-account"
//               className="transition-colors hover:text-[#F5D9A8]"
//             >
//               {isMarathi ? "खाते हटवा" : "Delete Account"}
//             </a>
//           </div>
//         </div>

//         {/* Bottom Footer */}
//         <div className="flex flex-col items-center justify-between gap-3 pt-5 text-center sm:flex-row sm:text-left">
//           <p className={`text-[11px] text-[#D6C3B2] ${marathiFont}`}>
//             © {new Date().getFullYear()}{" "}
//             {isMarathi
//               ? "माझे गुरुजी. सर्व हक्क राखीव."
//               : "My Guruji. All Rights Reserved."}
//           </p>

//           <p
//             className={`flex items-center gap-1 text-[11px] text-[#D6C3B2] ${marathiFont}`}
//           >
//             {isMarathi ? "श्रद्धेने तयार केले" : "Made with"}
//             <Heart
//               size={11}
//               className="shrink-0 fill-[#D4B477] text-[#D4B477]"
//             />
//             {isMarathi ? "आपल्यासाठी" : "for you"}
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  Smartphone,
  Users,
  CreditCard,
  ArrowRight,
} from "lucide-react";

import { useLanguage } from "../LanguageContext";
import { WHATSAPP_NUMBER, PHONE_DISPLAY } from "../siteConfig";
import appLogo from "../assets/guruji-navbar-logo.png";

const Footer = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr";

  const marathiFont = isMarathi ? "font-['Mukta']" : "";
  const marathiHeading = isMarathi ? "font-['Mukta'] leading-[1.4]" : "";

  const quickLinks = [
    { label: isMarathi ? "मुख्यपृष्ठ" : "Home", href: "#home" },
    { label: isMarathi ? "आमच्याबद्दल" : "About Us", href: "#about" },
    {
      label: isMarathi ? "कसे काम करते" : "How It Works",
      href: "#how-it-works",
    },
    { label: isMarathi ? "सेवा" : "Services", href: "#services" },
    {
      label: isMarathi ? "ॲप झलक" : "App Preview",
      href: "#app-showcase",
    },
    { label: isMarathi ? "संपर्क" : "Contact", href: "#contact" },
  ];

  const platformFeatures = [
    {
      icon: Smartphone,
      label: isMarathi ? "युजर ॲप" : "User App",
      href: "#app-showcase",
    },
    {
      icon: Users,
      label: isMarathi ? "गुरुजी ॲप" : "Guruji App",
      href: "#app-showcase",
    },
    {
      icon: CreditCard,
      label: isMarathi ? "कसे काम करते" : "How It Works",
      href: "#how-it-works",
    },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      href: "https://facebook.com",
      icon: (
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
          <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v2h-3v3.2h3V21h3.9z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/myguruji_nashik?jplx=eXh3b2g0M3I5bmd1&utm_source=qr",
      icon: (
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@Myguruji-c5c",
      icon: (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
          <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.5 12a31 31 0 0 0-.5-4.8ZM9.7 15.3V8.7l5.8 3.3-5.8 3.3Z" />
        </svg>
      ),
    },
  ];

  return (
    <footer
      className="relative w-full overflow-hidden text-[#F8EBDD]"
      style={{ backgroundColor: "#3A241A" }}
    >
      {/* Decorative Element */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#D4B477]/10" />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-7 sm:px-8 sm:py-8 md:px-10 lg:px-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#D4B477]/20 pb-7 text-left sm:grid-cols-2 sm:gap-x-8 sm:gap-y-8 lg:grid-cols-4 lg:gap-8">          {/* Brand Column */}
          <div className="min-w-0">
            <a href="#home" className="mb-3 inline-flex items-center gap-2">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#FFF4E5]">
                <img
                  src={appLogo}
                  alt="My Guruji Logo"
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <h2
                  className={`text-lg font-bold leading-[1.4] !text-white ${isMarathi ? "logo-mr" : "logo-en"
                    }`}
                >
                  {isMarathi ? "माझे गुरुजी" : "My Guruji"}
                </h2>
                <p className="text-[8px] leading-tight tracking-[1.5px] text-[#D6C3B2]">
                  {isMarathi
                    ? "श्रद्धा • सेवा • संस्कार"
                    : "FAITH • SERVICE • TRADITION"}
                </p>
              </div>
            </a>

            <p
              className={`max-w-sm text-xs font-medium leading-relaxed text-[#D6C3B2] ${marathiFont}`}
            >
              {isMarathi
                ? "माझे गुरुजी नाशिकमधील कुटुंबांना ऑनलाइन पूजा बुकिंग, पारदर्शक शुल्क तुलना आणि थेट तारीख उपलब्धतेसाठी पडताळणी केलेल्या गुरुजींशी जोडते."
                : "My Guruji connects Nashik families with verified Gurujis for online pooja booking, transparent fee comparison, and live date availability."}
            </p>

            {/* Social Links */}
            <div className="mt-4 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4B477]/30 text-[#E8C994] transition-all duration-300 hover:border-[#D4B477] hover:bg-[#D4B477] hover:text-[#3A241A]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="min-w-0">
            <h3
              className={`mb-4 text-sm font-bold text-[#F5D9A8] ${marathiHeading}`}
            >
              {isMarathi ? "महत्त्वाचे दुवे" : "Quick Links"}
            </h3>

            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`group inline-flex items-center gap-2 text-xs font-medium text-[#D6C3B2] transition-colors duration-300 hover:text-[#F5D9A8] ${marathiFont}`}
                  >
                    <ArrowRight
                      size={12}
                      className="shrink-0 text-[#B98B54] transition-transform duration-300 group-hover:translate-x-1"
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform Model Column */}
          <div className="min-w-0">
            <h3
              className={`mb-4 text-sm font-bold text-[#F5D9A8] ${marathiHeading}`}
            >
              {isMarathi ? "आमचे मॉडेल" : "Our Model"}
            </h3>

            <ul className="space-y-2.5">
              {platformFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <li key={feature.label}>
                    <a
                      href={feature.href}
                      className={`group inline-flex items-center gap-2 text-xs font-medium text-[#D6C3B2] transition-colors duration-300 hover:text-[#F5D9A8] ${marathiFont}`}
                    >
                      <Icon size={13} className="shrink-0 text-[#B98B54]" />
                      {feature.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="min-w-0 text-left">
            <h3
              className={`mb-4 text-sm font-bold text-[#F5D9A8] ${marathiHeading}`}
            >
              {isMarathi ? "संपर्क साधा" : "Get In Touch"}
            </h3>

            <ul className="space-y-4">
              {/* Phone */}
              {PHONE_DISPLAY && (
<li className="flex items-start gap-3 text-left">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4B477]/30 bg-[#D4B477]/10 text-[#D4B477]">
                  <Phone size={14} />
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <p className={`mb-1 text-[10px] text-[#D6C3B2] ${marathiFont}`}>
                    {isMarathi ? "फोन" : "Phone"}
                  </p>
                  <a
                    href={`tel:+${WHATSAPP_NUMBER}`}
                    className="block break-all text-xs font-semibold text-[#F1DFCB] hover:text-[#F5D9A8]"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </li>
)}

              {/* Email */}
              <li className="flex items-start gap-3 text-left">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4B477]/30 bg-[#D4B477]/10 text-[#D4B477]">
                  <Mail size={14} />
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <p className={`mb-1 text-[10px] text-[#D6C3B2] ${marathiFont}`}>
                    {isMarathi ? "ईमेल" : "Email"}
                  </p>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=myguruji.nashik@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block break-all text-xs font-semibold text-[#F1DFCB] hover:text-[#F5D9A8]"
                  >
                    myguruji.nashik@gmail.com
                  </a>
                </div>
              </li>

              {/* Location */}
              <li className="flex items-start gap-3 text-left">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4B477]/30 bg-[#D4B477]/10 text-[#D4B477]">
                  <MapPin size={14} />
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <p className={`mb-1 text-[10px] text-[#D6C3B2] ${marathiFont}`}>
                    {isMarathi ? "ठिकाण" : "Location"}
                  </p>
                  <p className={`text-xs font-semibold text-[#F1DFCB] ${marathiFont}`}>
                    {isMarathi ? "नाशिक, महाराष्ट्र" : "Nashik, Maharashtra"}
                  </p>
                </div>
              </li>
            </ul>

            <a
              href="#contact"
              className={`mt-5 inline-flex items-center gap-2 rounded-full border border-[#D4B477]/50 px-4 py-2 text-xs font-bold text-[#F5D9A8] transition-all duration-300 hover:bg-[#D4B477] hover:text-[#3A241A] ${marathiFont}`}
            >
              {isMarathi ? "संपर्क साधा" : "Contact Us"}
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* Legal Links */}
        <div className="flex flex-col items-center justify-between gap-3 border-b border-[#D4B477]/20 py-5 text-center sm:flex-row sm:text-left">
          <p className={`text-xs font-semibold text-[#D6C3B2] ${marathiFont}`}>
            {isMarathi ? "कायदेशीर माहिती" : "Legal Information"}
          </p>

          <div
            className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[11px] text-[#D6C3B2] ${marathiFont}`}
          >
            <a
              href="/terms-and-conditions"
              className="transition-colors hover:text-[#F5D9A8]"
            >
              {isMarathi ? "अटी आणि शर्ती" : "Terms & Conditions"}
            </a>
            <a
              href="/privacy-policy"
              className="transition-colors hover:text-[#F5D9A8]"
            >
              {isMarathi ? "गोपनीयता धोरण" : "Privacy Policy"}
            </a>
            <a
              href="/refund-policy"
              className="transition-colors hover:text-[#F5D9A8]"
            >
              {isMarathi ? "परतावा धोरण" : "Refund Policy"}
            </a>
            <a
              href="/delete-account"
              className="transition-colors hover:text-[#F5D9A8]"
            >
              {isMarathi ? "खाते हटवा" : "Delete Account"}
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-3 pt-5 text-center sm:flex-row sm:text-left">
          <p className={`text-[11px] text-[#D6C3B2] ${marathiFont}`}>
            © {new Date().getFullYear()}{" "}
            {isMarathi
              ? "माझे गुरुजी. सर्व हक्क राखीव."
              : "My Guruji. All Rights Reserved."}
          </p>

          <p className={`text-[11px] text-[#D6C3B2] ${marathiFont}`}>
            {isMarathi
              ? "Softcrowd Technologies द्वारे विकसित"
              : "Developed by Softcrowd Technologies"}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;