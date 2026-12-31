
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

const seo = {
  en: {
    title: "My Guruji — Book Verified Gurujis & Pooja Online in Nashik & Trimbakeshwar",
    description: "Book trusted, verified Gurujis online in Nashik and Trimbakeshwar for Satyanarayan, Griha Pravesh, Vastu Shanti, Kaal Sarp Dosh & more. Compare fees, check live date availability & book easily on My Guruji.",
  },
  mr: {
    title: "माझे गुरुजी — नाशिक व त्र्यंबकेश्वरमध्ये पडताळणी केलेले गुरुजी आणि पूजा ऑनलाइन बुक करा",
    description: "सत्यनारायण, गृहप्रवेश, वास्तुशांती, कालसर्प दोष आणि इतर पूजांसाठी नाशिक व त्र्यंबकेश्वरमधील विश्वासू गुरुजी ऑनलाइन बुक करा. शुल्काची तुलना करा आणि तारखांची थेट उपलब्धता तपासा.",
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");

  const toggleLanguage = (lang) => {
    setLanguage(lang);
    const meta = seo[lang === "mr" ? "mr" : "en"];
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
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
