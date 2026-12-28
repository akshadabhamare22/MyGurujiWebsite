import {
  ArrowUpRight,
  Flower2,
  Sun,
  House,
  HandHeart,
} from "lucide-react";

import { useLanguage } from "../LanguageContext";

const Services = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr";

  const services = [
    {
      number: "01",
      icon: Sun,
      title: "Satyanarayan Pooja",
      marathiTitle: "सत्यनारायण पूजा",
      description:
        "A sacred ritual performed for prosperity, happiness and family well-being.",
      marathiDescription:
        "कुटुंबाच्या सुख, समृद्धी आणि मंगलकार्यासाठी केली जाणारी पवित्र पूजा.",
      tag: isMarathi ? "लोकप्रिय" : "POPULAR",
    },
    {
      number: "02",
      icon: Flower2,
      title: "Ganesh Pooja",
      marathiTitle: "गणेश पूजा",
      description:
        "Seek the blessings of Lord Ganesha before new beginnings and special occasions.",
      marathiDescription:
        "नवीन कार्याच्या शुभारंभासाठी आणि मंगलप्रसंगी केली जाणारी गणेश पूजा.",
      tag: isMarathi ? "शुभ" : "AUSPICIOUS",
    },
    {
      number: "03",
      icon: House,
      title: "Vastu Shanti",
      marathiTitle: "वास्तुशांती",
      description:
        "Traditional rituals performed to bring peace and positivity to your home.",
      marathiDescription:
        "घरामध्ये सुख, शांती आणि सकारात्मकता नांदण्यासाठी केली जाणारी पूजा.",
      tag: isMarathi ? "पारंपरिक" : "TRADITIONAL",
    },
    {
      number: "04",
      icon: HandHeart,
      title: "Griha Pravesh",
      marathiTitle: "गृहप्रवेश पूजा",
      description:
        "Celebrate your new home with traditional rituals and divine blessings.",
      marathiDescription:
        "नवीन घरात प्रवेश करताना सुख-समृद्धीसाठी केली जाणारी पूजा.",
      tag: isMarathi ? "विशेष" : "SPECIAL",
    },
  ];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#FFF9EF] px-5 py-16 lg:px-10 lg:py-20"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#D4B477]/12 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#A05D22]/6 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1300px]">

        {/* Section Heading - Heading एका ओळीत, Paragraph मध्यभागी */}
        <div className="mx-auto mb-12 flex max-w-[900px] flex-col items-center justify-center text-center">

          {/* Small Label */}
          <div
            className={`mb-3 inline-flex items-center justify-center gap-2 text-[13px] font-bold tracking-wider text-[#A05D22] ${
              isMarathi ? "font-['Mukta']" : ""
            }`}
          >
            <span className="h-px w-7 bg-[#D4B477]" />
            {isMarathi ? "आमच्या सेवा" : "OUR SERVICES"}
            <span className="h-px w-7 bg-[#D4B477]" />
          </div>

          {/* Main Heading - एकाच ओळीत */}
          <h2
            className={`mb-3 text-center font-extrabold lg:whitespace-nowrap ${
              isMarathi
                ? "font-['Yatra_One'] text-[25px] leading-[1.45] sm:text-[31px] lg:text-[35px]"
                : "text-[28px] leading-[1.15] sm:text-[34px] lg:text-[40px]"
            }`}
            style={{ color: "#3A2015" }}
          >
            {isMarathi ? (
              <>
                प्रत्येक शुभ प्रसंगासाठी{" "}
                <span style={{ color: "#A05D22" }}>विशेष पूजा.</span>
              </>
            ) : (
              <>
                Sacred Rituals for{" "}
                <span style={{ color: "#A05D22" }}>Every Occasion.</span>
              </>
            )}
          </h2>

          {/* Paragraph - मध्यभागी, balanced */}
          <p
            className={`mx-auto max-w-[560px] text-center text-[14.5px] font-semibold leading-[1.7] sm:text-[15.5px] ${
              isMarathi ? "font-['Mukta']" : ""
            }`}
            style={{ color: "#3A2015" }}
          >
            {isMarathi
              ? "आपल्या धार्मिक विधी आणि शुभ कार्यांसाठी विविध पूजा सेवा एकाच ठिकाणी शोधा."
              : "Discover traditional pooja services for your religious ceremonies and auspicious occasions, all in one place."}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.number}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#EADBC8] bg-white p-5 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D4B477] hover:shadow-[0_16px_40px_rgba(107,70,51,0.10)]"
              >
                {/* Card Top: Number + Tag */}
                <div className="mb-5 flex items-center justify-between">
                  <span
                    className={`text-[11px] font-bold tracking-widest ${
                      isMarathi ? "font-['Mukta']" : ""
                    }`}
                    style={{ color: "#9A7E5E" }}
                  >
                    {service.number}
                  </span>

                  <span
                    className={`rounded-full border border-[#EADBC8] bg-[#FFF4E5] px-2.5 py-0.5 text-[9px] font-bold tracking-wide text-[#A05D22] ${
                      isMarathi ? "font-['Mukta']" : ""
                    }`}
                  >
                    {service.tag}
                  </span>
                </div>

                {/* Icon Box */}
                <div className="mb-5 flex h-[52px] w-[52px] items-center justify-center rounded-xl border border-[#D4B477] bg-[#F3E0C8] text-[#934B1D] shadow-sm transition-all duration-300 group-hover:bg-[#A05D22] group-hover:text-white">
                  <Icon size={24} strokeWidth={2} />
                </div>

                {/* Content */}
                <h3
                  className={`mb-1.5 text-[17px] font-extrabold leading-snug ${
                    isMarathi ? "font-['Mukta']" : ""
                  }`}
                  style={{ color: "#3A2015" }}
                >
                  {isMarathi ? service.marathiTitle : service.title}
                </h3>

                <p
                  className={`mb-6 flex-1 text-[12.5px] font-medium leading-[1.65] sm:text-[13px] ${
                    isMarathi ? "font-['Mukta']" : ""
                  }`}
                  style={{ color: "#5E4838" }}
                >
                  {isMarathi
                    ? service.marathiDescription
                    : service.description}
                </p>

                {/* Explore Link */}
                <a
                  href="#booking"
                  className={`inline-flex items-center gap-1.5 self-start border-b border-[#D4B477] pb-0.5 text-[12.5px] font-bold text-[#A05D22] transition-all duration-300 group-hover:gap-2.5 ${
                    isMarathi ? "font-['Mukta']" : ""
                  }`}
                >
                  {isMarathi ? "पूजा बुक करा" : "Book This Pooja"}
                  <ArrowUpRight size={14} />
                </a>

                {/* Bottom Decorative Line */}
                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#A05D22] transition-all duration-300 group-hover:w-full" />
              </div>
            );
          })}

        </div>

        {/* Bottom Note - AI icon काढून क्लीन सुवर्ण रेषा */}
        <div className="mt-10 flex flex-col items-center justify-center gap-2 text-center">
          <span className="h-px w-12 bg-[#D4B477]" />
          <p
            className={`text-[13.5px] font-semibold tracking-wide ${
              isMarathi ? "font-['Mukta']" : ""
            }`}
            style={{ color: "#5E4838" }}
          >
            {isMarathi
              ? "आपल्या प्रत्येक शुभ कार्यात आम्ही सोबत आहोत."
              : "Making every auspicious occasion more meaningful."}
          </p>
        </div>

      </div>
    </section>
  );
};

export default Services;