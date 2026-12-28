import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  Heart,
  Flower2,
  ArrowRight,
} from "lucide-react";

import { useLanguage } from "../LanguageContext";
import appLogo from "../assets/guruji-navbar-logo.png";

const Footer = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr";

  const marathiFont = isMarathi ? "font-['Mukta']" : "";
  const marathiHeading = isMarathi ? "font-['Mukta'] leading-[1.7] py-1" : "";

  const quickLinks = [
    { label: isMarathi ? "मुख्यपृष्ठ" : "Home", href: "#home" },
    { label: isMarathi ? "आमच्याबद्दल" : "About Us", href: "#about" },
    { label: isMarathi ? "गुरुजी ऑन डिमांड" : "Guruji On Demand", href: "#guruji" },
    { label: isMarathi ? "ॲप झलक" : "App Preview", href: "#app-showcase" },
    { label: isMarathi ? "संपर्क" : "Contact", href: "#contact" },
  ];

  const services = [
    {
      label: isMarathi ? "वैदिक परंपरा" : "Vedic Traditions",
      href: "#guruji",
    },
    {
      label: isMarathi ? "योग्य मार्गदर्शन" : "Guided with Care",
      href: "#guruji",
    },
    {
      label: isMarathi ? "श्रद्धा आणि संस्कार" : "Faith & Values",
      href: "#guruji",
    },
  ];

  return (
    <footer
      className="relative overflow-hidden text-[#F8EBDD]"
      style={{ backgroundColor: "#3A241A" }}
    >
      {/* Decorative Elements */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#D4B477]/10" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-[#D4B477]/10" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-[#D4B477]/10" />

      <div className="relative mx-auto max-w-7xl px-5 pb-5 pt-12 md:px-10 lg:px-12">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#D4B477]/20 pb-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <a href="#home" className="mb-4 inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-[#FFF4E5]">
                <img
                  src={appLogo}
                  alt="My Guruji Logo"
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <h2 className={`py-1 text-[22px] font-bold leading-[1.6] text-[#F5D9A8] ${marathiHeading}`}>
                  {isMarathi ? "माझे गुरुजी" : "My Guruji"}
                </h2>

                <p className="text-[10px] tracking-[2px] leading-relaxed text-[#D6C3B2]">
                  {isMarathi
                    ? "श्रद्धा • सेवा • संस्कार"
                    : "FAITH • SERVICE • TRADITION"}
                </p>
              </div>
            </a>

            <p className={`max-w-xs text-[13px] font-medium leading-[1.9] text-[#D6C3B2] ${marathiFont}`}>
              {isMarathi
                ? "आपल्या धार्मिक विधी आणि शुभ कार्यांसाठी योग्य गुरुजी शोधण्याचा एक सोपा आणि विश्वासार्ह मार्ग."
                : "A simple and convenient way to find the right Guruji for your religious ceremonies."}
            </p>

            {/* Social Links */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4B477]/30 text-[#E8C994] transition-all duration-300 hover:border-[#D4B477] hover:bg-[#D4B477] hover:text-[#3A241A]"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v2h-3v3.2h3V21h3.9z" />
                </svg>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4B477]/30 text-[#E8C994] transition-all duration-300 hover:border-[#D4B477] hover:bg-[#D4B477] hover:text-[#3A241A]"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4B477]/30 text-[#E8C994] transition-all duration-300 hover:border-[#D4B477] hover:bg-[#D4B477] hover:text-[#3A241A]"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.5 12a31 31 0 0 0-.5-4.8ZM9.7 15.3V8.7l5.8 3.3-5.8 3.3Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`mb-5 py-1 text-[17px] font-bold leading-[1.7] text-[#F5D9A8] ${marathiHeading}`}>
              {isMarathi ? "महत्त्वाचे दुवे" : "Quick Links"}
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`group inline-flex items-center gap-2 py-0.5 text-[13px] font-medium leading-[1.8] text-[#D6C3B2] transition-colors duration-300 hover:text-[#F5D9A8] ${marathiFont}`}
                  >
                    <ArrowRight
                      size={13}
                      className="shrink-0 text-[#B98B54] transition-transform duration-300 group-hover:translate-x-1"
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Features (formerly Services) */}
          <div>
            <h3 className={`mb-5 py-1 text-[17px] font-bold leading-[1.7] text-[#F5D9A8] ${marathiHeading}`}>
              {isMarathi ? "आमची वैशिष्ट्ये" : "Our Features"}
            </h3>

            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.label}>
                  <a
                    href={service.href}
                    className={`group inline-flex items-center gap-2 py-0.5 text-[13px] font-medium leading-[1.8] text-[#D6C3B2] transition-colors duration-300 hover:text-[#F5D9A8] ${marathiFont}`}
                  >
                    <Flower2 size={13} className="shrink-0 text-[#B98B54]" />
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={`mb-5 py-1 text-[17px] font-bold leading-[1.7] text-[#F5D9A8] ${marathiHeading}`}>
              {isMarathi ? "संपर्क साधा" : "Get In Touch"}
            </h3>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4B477]/30 bg-[#D4B477]/10 text-[#D4B477]">
                  <Phone size={15} />
                </div>

                <div>
                  <p className={`mb-0.5 text-[11px] leading-[1.8] text-[#D6C3B2] ${marathiFont}`}>
                    {isMarathi ? "फोन नंबर" : "Phone Number"}
                  </p>
                  <a
                    href="tel:+91XXXXXXXXXX"
                    className="text-[13px] font-semibold text-[#F1DFCB] transition-colors hover:text-[#F5D9A8]"
                  >
                    +91 XXXXX XXXXX
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4B477]/30 bg-[#D4B477]/10 text-[#D4B477]">
                  <Mail size={15} />
                </div>

                <div>
                  <p className={`mb-0.5 text-[11px] leading-[1.8] text-[#D6C3B2] ${marathiFont}`}>
                    {isMarathi ? "ईमेल" : "Email Address"}
                  </p>
                  <a
                    href="mailto:info@myguruji.com"
                    className="break-all text-[13px] font-semibold text-[#F1DFCB] transition-colors hover:text-[#F5D9A8]"
                  >
                    info@myguruji.com
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4B477]/30 bg-[#D4B477]/10 text-[#D4B477]">
                  <MapPin size={15} />
                </div>

                <div>
                  <p className={`mb-0.5 text-[11px] leading-[1.8] text-[#D6C3B2] ${marathiFont}`}>
                    {isMarathi ? "ठिकाण" : "Location"}
                  </p>
                  <p className={`text-[13px] font-semibold leading-[1.8] text-[#F1DFCB] ${marathiFont}`}>
                    {isMarathi ? "नाशिक, महाराष्ट्र" : "Nashik, Maharashtra"}
                  </p>
                </div>
              </li>
            </ul>

            <a
              href="#contact"
              className={`mt-6 inline-flex items-center gap-2 rounded-full border border-[#D4B477]/50 px-4 py-2 text-[12.5px] font-bold leading-[1.8] text-[#F5D9A8] transition-all duration-300 hover:bg-[#D4B477] hover:text-[#3A241A] ${marathiFont}`}
            >
              {isMarathi ? "आमच्याशी संपर्क साधा" : "Contact Us"}
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* Legal Links */}
        <div className="flex flex-col items-center justify-between gap-4 border-b border-[#D4B477]/20 py-5 md:flex-row">
          <p className={`py-1 text-[12.5px] font-semibold leading-[1.8] text-[#D6C3B2] ${marathiFont}`}>
            {isMarathi ? "कायदेशीर माहिती" : "Legal Information"}
          </p>

          <div className={`flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] leading-[1.9] text-[#D6C3B2] ${marathiFont}`}>
            <a
              href="/terms-and-conditions"
              className="py-0.5 transition-colors hover:text-[#F5D9A8]"
            >
              {isMarathi ? "अटी आणि शर्ती" : "Terms & Conditions"}
            </a>

            <a
              href="/privacy-policy"
              className="py-0.5 transition-colors hover:text-[#F5D9A8]"
            >
              {isMarathi ? "गोपनीयता धोरण" : "Privacy Policy"}
            </a>

            <a
              href="/refund-policy"
              className="py-0.5 transition-colors hover:text-[#F5D9A8]"
            >
              {isMarathi ? "परतावा धोरण" : "Refund Policy"}
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-3 pt-5 text-center md:flex-row md:text-left">
          <p className={`py-1 text-[11.5px] leading-[1.8] text-[#D6C3B2] ${marathiFont}`}>
            © {new Date().getFullYear()}{" "}
            {isMarathi
              ? "माझे गुरुजी. सर्व हक्क राखीव."
              : "My Guruji. All Rights Reserved."}
          </p>

          <p className={`flex items-center gap-1.5 py-1 text-[11.5px] leading-[1.8] text-[#D6C3B2] ${marathiFont}`}>
            {isMarathi ? "श्रद्धेने तयार केले" : "Made with"}
            <Heart size={12} className="shrink-0 fill-[#D4B477] text-[#D4B477]" />
            {isMarathi ? "आपल्यासाठी" : "for you"}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;