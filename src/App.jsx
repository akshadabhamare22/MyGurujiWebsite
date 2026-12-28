
import { LanguageProvider } from "./LanguageContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";

function App() {
  return (
    <LanguageProvider>
      <Navbar />
      <Home />
      <Footer />
    </LanguageProvider>
  );
}

export default App;
