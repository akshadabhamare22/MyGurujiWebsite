
// import { LanguageProvider } from "./LanguageContext";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Footer from "./components/Footer";

// function App() {
//   return (
//     <LanguageProvider>
//       <Navbar />
//       <Home />
//       <Footer />
//     </LanguageProvider>
//   );
// }

// export default App;






import { useEffect, useState } from "react";
import { LanguageProvider } from "./LanguageContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Footer from "./components/Footer";

const legalPages = {
  "/terms-and-conditions": TermsAndConditions,
  "/privacy-policy": PrivacyPolicy,
};

const getPath = () => window.location.pathname.replace(/\/+$/, "") || "/";

function App() {
  const [path, setPath] = useState(getPath);
  const [visit, setVisit] = useState(0);

  // Open pages without reloading, so the selected language is kept
  useEffect(() => {
    const handleClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      const href = event.target.closest("a")?.getAttribute("href");
      if (!href) return;

      let url = null;
      if (legalPages[href]) url = href;
      // Navbar/footer section links (#about etc.) used from a legal page
      else if (href.startsWith("#") && legalPages[getPath()]) url = `/${href}`;
      if (!url) return;

      event.preventDefault();
      window.history.pushState({}, "", url);
      setPath(getPath());
      setVisit((count) => count + 1);
    };

    const handlePopState = () => setPath(getPath());

    document.addEventListener("click", handleClick);
    window.addEventListener("popstate", handlePopState);
    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // Scroll to the requested section, or to the top of a new page
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    if (section) section.scrollIntoView();
    else if (visit > 0) window.scrollTo({ top: 0, behavior: "instant" });
  }, [visit]);

  const LegalRoute = legalPages[path];

  return (
    <LanguageProvider>
      <Navbar />
      {LegalRoute ? <LegalRoute /> : <Home />}
      <Footer />
    </LanguageProvider>
  );
}

export default App;