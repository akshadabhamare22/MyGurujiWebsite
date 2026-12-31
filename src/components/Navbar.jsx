// import { useState } from "react";
// import { Menu, X } from "lucide-react";
// import { useLanguage } from "../LanguageContext";
// import appIcon from "../assets/guruji-navbar-logo.png";

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const { language, setLanguage, t } = useLanguage();

//   const isMarathi = language === "mr";

//   const brandName =
//     language === "en" ? "My Guruji" : "माझे गुरुजी";

//   const navLinks = [
//     { name: t.home, href: "#home" },
//     { name: t.about, href: "#about" },
//     {
//       name: isMarathi ? "कसे काम करते" : "How It Works",
//       href: "#how-it-works",
//     },
//     {
//       name: isMarathi ? "गुरुजी ऑन डिमांड" : "Guruji On Demand",
//       href: "#guruji-profiles",
//     },
//     {
//       name: isMarathi ? "ॲप झलक" : "App Preview",
//       href: "#app-showcase",
//     },
//     { name: t.contact, href: "#contact" },
//   ];

//   const changeLanguage = (lang) => {
//     setLanguage(lang);
//     setMenuOpen(false);
//   };

//   const LanguageToggle = () => (
//     <div className="flex items-center gap-3">
//       <button
//         onClick={() => changeLanguage("en")}
//         className={`text-xs font-semibold transition-colors duration-200 ${
//           language === "en"
//             ? "text-[#A05D22]"
//             : "text-[#8B7566] hover:text-[#4A3025]"
//         }`}
//       >
//         EN
//       </button>

//       <span className="h-3 w-px bg-[#EADBC8]" />

//       <button
//         onClick={() => changeLanguage("mr")}
//         className={`text-xs font-semibold transition-colors duration-200 ${
//           language === "mr"
//             ? "text-[#A05D22]"
//             : "text-[#8B7566] hover:text-[#4A3025]"
//         }`}
//       >
//         MR
//       </button>
//     </div>
//   );

//   return (
//     <header className="sticky top-0 z-50 border-b border-[#EADBC8] bg-[#FFF4E5]">
//       <div className="mx-auto flex h-[88px] max-w-[1320px] items-center justify-between px-5 lg:px-10">

//         {/* Logo and Brand Name */}
//         <a href="#home" className="flex shrink-0 items-center gap-3">
//           <img
//             src={appIcon}
//             alt="My Guruji"
//             className="h-[72px] w-[72px] shrink-0 object-contain"
//           />

//           <div className="flex flex-col">
//             <h1 className="!m-0 whitespace-nowrap font-['Baloo_2'] !text-[29px] !font-extrabold !leading-tight !text-[#8B4A24]">
//               {brandName}
//             </h1>

//             <p
//               className={`!m-0 text-[10px] tracking-wide text-[#8B7566] ${
//                 isMarathi ? "font-['Mukta']" : ""
//               }`}
//             >
//               {t.tagline}
//             </p>
//           </div>
//         </a>

//         {/* Desktop Navigation */}
//         <nav className="hidden items-center gap-7 lg:flex">
//           {navLinks.map((link) => (
//             <a
//               key={link.href}
//               href={link.href}
//               className={`border-b border-transparent py-3 text-[14px] font-semibold text-[#4A3025] transition-all duration-200 hover:border-[#A05D22] hover:text-[#A05D22] ${
//                 isMarathi ? "font-['Mukta']" : ""
//               }`}
//             >
//               {link.name}
//             </a>
//           ))}
//         </nav>

//         {/* Desktop Actions */}
//         <div className="hidden items-center gap-6 lg:flex">
//           <LanguageToggle />

//           <a
//             href="#download-app"
//             className={`rounded-full bg-[#A05D22] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#6B4633] ${
//               isMarathi ? "font-['Mukta']" : ""
//             }`}
//           >
//             {isMarathi ? "ॲप डाउनलोड करा" : "Download App"}
//           </a>
//         </div>

//         {/* Mobile Actions */}
//         <div className="flex items-center gap-5 lg:hidden">
//           <LanguageToggle />

//           <button
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="text-[#6B4633] transition-colors hover:text-[#A05D22]"
//             aria-label="Toggle navigation"
//             aria-expanded={menuOpen}
//           >
//             {menuOpen ? <X size={25} /> : <Menu size={25} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       {menuOpen && (
//         <div className="border-t border-[#EADBC8] bg-[#FFF4E5] px-5 py-4 lg:hidden">
//           <nav className="flex flex-col">
//             {navLinks.map((link) => (
//               <a
//                 key={link.href}
//                 href={link.href}
//                 onClick={() => setMenuOpen(false)}
//                 className={`border-b border-[#EADBC8] py-3 text-sm font-medium text-[#4A3025] transition-colors hover:text-[#A05D22] ${
//                   isMarathi ? "font-['Mukta']" : ""
//                 }`}
//               >
//                 {link.name}
//               </a>
//             ))}

//             <a
//               href="#download-app"
//               onClick={() => setMenuOpen(false)}
//               className={`mt-4 rounded-full bg-[#A05D22] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#6B4633] ${
//                 isMarathi ? "font-['Mukta']" : ""
//               }`}
//             >
//               {isMarathi ? "ॲप डाउनलोड करा" : "Download App"}
//             </a>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Navbar;











// import { useState } from "react";
// import { Menu, X } from "lucide-react";
// import { useLanguage } from "../LanguageContext";
// import appIcon from "../assets/guruji-navbar-logo.png";

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const { language, setLanguage, t } = useLanguage();

//   const isMarathi = language === "mr";

//   const brandName =
//     language === "en" ? "My Guruji" : "माझे गुरुजी";

//   const navLinks = [
//     { name: t.home, href: "#home" },
//     { name: t.about, href: "#about" },
//     {
//       name: isMarathi ? "कसे काम करते" : "How It Works",
//       href: "#how-it-works",
//     },
//     {
//       name: isMarathi ? "सेवा" : "Services",
//       href: "#services",
//     },
//     {
//       name: isMarathi ? "ॲप झलक" : "App Preview",
//       href: "#app-showcase",
//     },
//     { name: t.contact, href: "#contact" },
//   ];

//   const changeLanguage = (lang) => {
//     setLanguage(lang);
//     setMenuOpen(false);
//   };

//   const LanguageToggle = () => (
//     <div className="flex items-center gap-3">
//       <button
//         onClick={() => changeLanguage("en")}
//         className={`text-xs font-semibold transition-colors duration-200 ${
//           language === "en"
//             ? "text-[#A05D22]"
//             : "text-[#8B7566] hover:text-[#4A3025]"
//         }`}
//       >
//         EN
//       </button>

//       <span className="h-3 w-px bg-[#EADBC8]" />

//       <button
//         onClick={() => changeLanguage("mr")}
//         className={`text-xs font-semibold transition-colors duration-200 ${
//           language === "mr"
//             ? "text-[#A05D22]"
//             : "text-[#8B7566] hover:text-[#4A3025]"
//         }`}
//       >
//         MR
//       </button>
//     </div>
//   );

//   return (
//     <header className="sticky top-0 z-50 border-b border-[#EADBC8] bg-[#FFF4E5]">
//       <div className="mx-auto flex h-[88px] max-w-[1320px] items-center justify-between px-5 lg:px-10">

//         {/* Logo and Brand Name */}
//         <a href="#home" className="flex shrink-0 items-center gap-3">
//           <img
//             src={appIcon}
//             alt="My Guruji"
//             className="h-[72px] w-[72px] shrink-0 object-contain"
//           />

//           <div className="flex flex-col">
//             <h1 className="!m-0 whitespace-nowrap font-['Baloo_2'] !text-[29px] !font-extrabold !leading-tight !text-[#8B4A24]">
//               {brandName}
//             </h1>

//             <p
//               className={`!m-0 text-[10px] tracking-wide text-[#8B7566] ${
//                 isMarathi ? "font-['Mukta']" : ""
//               }`}
//             >
//               {t.tagline}
//             </p>
//           </div>
//         </a>

//         {/* Desktop Navigation */}
//         <nav className="hidden items-center gap-7 lg:flex">
//           {navLinks.map((link) => (
//             <a
//               key={link.href}
//               href={link.href}
//               className={`border-b border-transparent py-3 text-[14px] font-semibold text-[#4A3025] transition-all duration-200 hover:border-[#A05D22] hover:text-[#A05D22] ${
//                 isMarathi ? "font-['Mukta']" : ""
//               }`}
//             >
//               {link.name}
//             </a>
//           ))}
//         </nav>

//         {/* Desktop Actions */}
//         <div className="hidden items-center gap-6 lg:flex">
//           <LanguageToggle />

//           <a
//             href="#download-app"
//             className={`rounded-full bg-[#A05D22] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#6B4633] ${
//               isMarathi ? "font-['Mukta']" : ""
//             }`}
//           >
//             {isMarathi ? "ॲप डाउनलोड करा" : "Download App"}
//           </a>
//         </div>

//         {/* Mobile Actions */}
//         <div className="flex items-center gap-5 lg:hidden">
//           <LanguageToggle />

//           <button
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="text-[#6B4633] transition-colors hover:text-[#A05D22]"
//             aria-label="Toggle navigation"
//             aria-expanded={menuOpen}
//           >
//             {menuOpen ? <X size={25} /> : <Menu size={25} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       {menuOpen && (
//         <div className="border-t border-[#EADBC8] bg-[#FFF4E5] px-5 py-4 lg:hidden">
//           <nav className="flex flex-col">
//             {navLinks.map((link) => (
//               <a
//                 key={link.href}
//                 href={link.href}
//                 onClick={() => setMenuOpen(false)}
//                 className={`border-b border-[#EADBC8] py-3 text-sm font-medium text-[#4A3025] transition-colors hover:text-[#A05D22] ${
//                   isMarathi ? "font-['Mukta']" : ""
//                 }`}
//               >
//                 {link.name}
//               </a>
//             ))}

//             <a
//               href="#download-app"
//               onClick={() => setMenuOpen(false)}
//               className={`mt-4 rounded-full bg-[#A05D22] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#6B4633] ${
//                 isMarathi ? "font-['Mukta']" : ""
//               }`}
//             >
//               {isMarathi ? "ॲप डाउनलोड करा" : "Download App"}
//             </a>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Navbar;





import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../LanguageContext";
import { DOWNLOAD_LINK } from "../siteConfig";
import appIcon from "../assets/guruji-navbar-logo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const isMarathi = language === "mr";

  const brandName =
    language === "en" ? "My Guruji" : "माझे गुरुजी";

  const navLinks = [
    { name: t.home, href: "#home" },
    { name: t.about, href: "#about" },
    {
      name: isMarathi ? "कसे काम करते" : "How It Works",
      href: "#how-it-works",
    },
    {
      name: isMarathi ? "सेवा" : "Services",
      href: "#services",
    },
    {
      name: isMarathi ? "ॲप झलक" : "App Preview",
      href: "#app-showcase",
    },
    { name: t.contact, href: "#contact" },
  ];

  const changeLanguage = (lang) => {
    setLanguage(lang);
    setMenuOpen(false);
  };

  const LanguageToggle = () => (
    <div className="flex items-center gap-3">
      <button
        onClick={() => changeLanguage("en")}
        className={`text-xs font-semibold transition-colors duration-200 ${
          language === "en"
            ? "text-[#A05D22]"
            : "text-[#8B7566] hover:text-[#4A3025]"
        }`}
      >
        EN
      </button>

      <span className="h-3 w-px bg-[#EADBC8]" />

      <button
        onClick={() => changeLanguage("mr")}
        className={`text-xs font-semibold transition-colors duration-200 ${
          language === "mr"
            ? "text-[#A05D22]"
            : "text-[#8B7566] hover:text-[#4A3025]"
        }`}
      >
        MR
      </button>
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[#EADBC8] bg-[#FFF4E5]">
      <div className="mx-auto flex h-[88px] max-w-[1320px] items-center justify-between px-5 lg:px-10">

        {/* Logo and Brand Name */}
        <a href="#home" className="flex shrink-0 items-center gap-3">
          <img
            src={appIcon}
            alt="My Guruji"
            className="h-[72px] w-[72px] shrink-0 object-contain"
          />

          <div className="flex flex-col">
            <h1 className={`${isMarathi ? "logo-mr" : "logo-en"} !m-0 whitespace-nowrap !text-[29px] !font-extrabold !leading-tight !text-[#8B4A24]`}>
              {brandName}
            </h1>

            <p
                className={`!m-0 text-[12px] font-bold leading-snug !text-[#4A2E1E] sm:text-[13px] ${
                  isMarathi ? "font-['Mukta']" : ""
                }`}
              >
                {t.tagline}
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`border-b border-transparent py-3 text-[14px] font-semibold text-[#4A3025] transition-all duration-200 hover:border-[#A05D22] hover:text-[#A05D22] ${
                isMarathi ? "font-['Mukta']" : ""
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-6 lg:flex">
          <LanguageToggle />

          <a
            href={DOWNLOAD_LINK}
            className={`rounded-full bg-[#A05D22] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#6B4633] ${
              isMarathi ? "font-['Mukta']" : ""
            }`}
          >
            {isMarathi ? "ॲप डाउनलोड करा" : "Download App"}
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-5 lg:hidden">
          <LanguageToggle />

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[#6B4633] transition-colors hover:text-[#A05D22]"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-[#EADBC8] bg-[#FFF4E5] px-5 py-4 lg:hidden">
          <nav className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`border-b border-[#EADBC8] py-3 text-sm font-medium text-[#4A3025] transition-colors hover:text-[#A05D22] ${
                  isMarathi ? "font-['Mukta']" : ""
                }`}
              >
                {link.name}
              </a>
            ))}

            <a
              href={DOWNLOAD_LINK}
              onClick={() => setMenuOpen(false)}
              className={`mt-4 rounded-full bg-[#A05D22] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#6B4633] ${
                isMarathi ? "font-['Mukta']" : ""
              }`}
            >
              {isMarathi ? "ॲप डाउनलोड करा" : "Download App"}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;