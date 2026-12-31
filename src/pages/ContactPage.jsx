import { useEffect } from "react";
import Contact from "./Contact";

const ContactPage = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Contact Us | My Guruji";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main>
      <Contact />
    </main>
  );
};

export default ContactPage;