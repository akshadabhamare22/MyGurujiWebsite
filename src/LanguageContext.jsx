
import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

export const translations = {
  en: {
    home: "Home",
    about: "About Us",
    services: "Services",
    guruji: "Our Guruji",
    contact: "Contact",
    booking: "Download App",
    tagline: "Connecting Devotion with Tradition",
  },
  mr: {
    home: "मुख्यपृष्ठ",
    about: "आमच्याबद्दल",
    services: "सेवा",
    guruji: "आमचे गुरुजी",
    contact: "संपर्क",
    booking: "पूजा बुक करा",
    tagline: "भक्ती आणि परंपरेचा सुंदर संगम",
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");

  const toggleLanguage = (lang) => {
    setLanguage(lang);
    document.documentElement.lang = lang === "mr" ? "mr" : "en";
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: toggleLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
