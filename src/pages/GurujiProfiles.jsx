import { useRef } from "react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { useLanguage } from "../LanguageContext";

const GurujiProfiles = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr";
  const scrollRef = useRef(null);

  const gurujis = [
    {
      name: "Pramod Pingale Guruji",
      mr: "प्रमोद पिंगळे गुरुजी",
      location: "Trimbakeshwar, Nashik",
      image:
        "https://i-media.vyaparify.com/vcards/profiles/20916/IMG-20240105-WA0025.jpg",
    },
    {
      name: "Pramod Devkute Guruji",
      mr: "प्रमोद देवकुटे गुरुजी",
      location: "Trimbakeshwar, Nashik",
      image:
        "https://www.pitrudoshnivaran.com/images/about/about-guruji.png",
    },
    {
      name: "Abhishek Wadekar Guruji",
      mr: "अभिषेक वाडेकर गुरुजी",
      location: "Trimbakeshwar, Nashik",
      image:
        "https://static.wixstatic.com/media/986805_511b19ecaa9f4d03a8cde7adc181b0c2~mv2.png/v1/fill/w_461%2Ch_581%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/986805_511b19ecaa9f4d03a8cde7adc181b0c2~mv2.png",
    },
    {
      name: "Prasad Guruji",
      mr: "प्रसाद गुरुजी",
      location: "Trimbakeshwar, Nashik",
      image:
        "https://trimbakeshwargurujinashik.com/wp-content/uploads/2023/07/356944486_817691843201847_2271133486742121487_n.jpg",
    },
    {
      name: "Manoj Vinayak Thete",
      mr: "मनोज विनायक थेते",
      location: "Trimbakeshwar, Nashik",
      image:
        "https://temple.yatradham.org/public/Product/pandit/pandit_MjfVD3cV_202404181523140.jpeg",
    },
    {
      name: "Bhavesh Shikhare Guruji",
      mr: "भावेश शिखरे गुरुजी",
      location: "Trimbakeshwar, Nashik",
      image:
        "https://admin.trimbakeshwar.org/uploads/pandits/1766402096_d6701b1b1c9ccafd0960.jpg",
    },
    {
      name: "Pandit Pankaj Guruji",
      mr: "पंडित पंकज गुरुजी",
      location: "Trimbakeshwar, Nashik",
      image:
        "https://www.mindstick.com/mindstickarticle/c2c33f57-f1db-4acb-b004-e2f63c58b193/images/c2c33f57-f1db-4acb-b004-e2f63c58b193.jpeg?noc=638305855290000000",
    },
    {
      name: "Pandit Guruji",
      mr: "पंडित गुरुजी",
      location: "Trimbakeshwar, Nashik",
      image:
        "https://admin.trimbakeshwar.org/uploads/carousel/img_694fa63dc18cb.webp",
    },
    {
      name: "Vedic Pandit Guruji",
      mr: "वैदिक पंडित गुरुजी",
      location: "Trimbakeshwar, Nashik",
      image:
        "https://admin.trimbakeshwar.org/uploads/carousel/img_694fa63dc1e68.webp",
    },
    {
      name: "Traditional Pandit Guruji",
      mr: "पारंपरिक पंडित गुरुजी",
      location: "Trimbakeshwar, Nashik",
      image:
        "https://admin.trimbakeshwar.org/uploads/carousel/img_6a5e74629e636.jpg",
    },
  ];

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "right" ? 360 : -360,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="guruji-profiles"
      className="relative overflow-hidden bg-[#FFF8ED] px-4 py-14 sm:px-6 lg:px-10"
    >
      {/* Background subtle glow */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#E9BD83]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#D99A52]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1300px]">

        {/* Centered Heading */}
        <div className="mx-auto mb-8 flex max-w-[700px] flex-col items-center justify-center text-center">
          <div
            className={`mb-2.5 inline-flex items-center justify-center gap-2 text-[13px] font-bold tracking-wider text-[#A05D22] ${
              isMarathi ? "font-['Mukta']" : ""
            }`}
          >
            <span className="h-px w-7 bg-[#D4B477]" />
            {isMarathi ? "गुरुजी" : "Guruji"}
            <span className="h-px w-7 bg-[#D4B477]" />
          </div>

          <h2
            className={`mb-2 text-center text-xl font-extrabold sm:text-2xl md:text-3xl ${
              isMarathi ? "font-['Yatra_One'] leading-[1.45]" : ""
            }`}
            style={{ color: "#3A2015" }}
          >
            {isMarathi ? "आपल्या परिसरातील गुरुजी" : "Find Your Guruji"}
          </h2>

          <p
            className={`mx-auto max-w-[500px] text-center text-sm font-medium leading-[1.7] text-[#5E4838] sm:text-[15px] ${
              isMarathi ? "font-['Mukta']" : ""
            }`}
          >
            {isMarathi
              ? "नाशिक परिसरातील अनुभवी आणि प्रमाणित गुरुजींची माहिती पहा."
              : "Explore experienced and certified Guruji profiles around Nashik."}
          </p>
        </div>

        {/* Carousel Wrapper */}
        <div className="relative">

          {/* Left Previous Button */}
          <button
            onClick={() => scroll("left")}
            aria-label="Previous"
            className="absolute left-0 top-1/2 z-20 -translate-y-1/2 rounded-full border border-[#D4B477] bg-white/95 p-2.5 text-[#A05D22] shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-[#A05D22] hover:text-white sm:left-2"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Right Next Button */}
          <button
            onClick={() => scroll("right")}
            aria-label="Next"
            className="absolute right-0 top-1/2 z-20 -translate-y-1/2 rounded-full border border-[#D4B477] bg-white/95 p-2.5 text-[#A05D22] shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-[#A05D22] hover:text-white sm:right-2"
          >
            <ChevronRight size={20} />
          </button>

          {/* Scrollable Cards */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto px-8 pb-5 pt-2 scroll-smooth sm:gap-5 sm:px-10"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {gurujis.map((guru, index) => (
              <div
                key={index}
                className="group w-[165px] shrink-0 rounded-2xl border border-[#EADBC8] bg-white p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#D4B477] hover:shadow-[0_16px_40px_rgba(107,70,51,0.12)] sm:w-[185px]"
              >
                {/* Guruji Image */}
                <div className="mx-auto mb-4 h-[105px] w-[105px] overflow-hidden rounded-full border-[3px] border-[#F3E6D8] bg-[#FFF8ED] shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-[#A05D22] sm:h-[115px] sm:w-[115px]">
                  <img
                    src={guru.image}
                    alt={guru.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Name */}
                <h3
                  className={`min-h-[40px] text-sm font-bold leading-5 text-[#3A2015] ${
                    isMarathi ? "font-['Mukta']" : ""
                  }`}
                >
                  {isMarathi ? guru.mr : guru.name}
                </h3>

                {/* Location */}
                <div className="mt-2 flex items-center justify-center gap-1 text-[#6B4633]">
                  <MapPin size={13} className="text-[#A05D22]" />
                  <span
                    className={`text-[10px] font-medium sm:text-[11px] ${
                      isMarathi ? "font-['Mukta']" : ""
                    }`}
                  >
                    {guru.location}
                  </span>
                </div>

                {/* Button */}
                <div
                  className={`mt-3 rounded-full bg-[#FFF4E5] px-3 py-2 text-[11px] font-bold text-[#A05D22] transition-all duration-300 group-hover:bg-[#A05D22] group-hover:text-white ${
                    isMarathi ? "font-['Mukta']" : ""
                  }`}
                >
                  {isMarathi ? "गुरुजी प्रोफाइल" : "Guruji Profile"}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default GurujiProfiles;