import { useEffect, useState } from "react";
import { useLanguage } from "../LanguageContext";

const UPDATED = "30 December 2026";
const COMPANY = "My Guruji";
const EMAIL = "myguruji.nashik@gmail.com";
const terms = {
  title: "Terms & Conditions",
  mr: "अटी आणि शर्ती",
  intro: `These Terms apply to the ${COMPANY} website and mobile app, which connect families in Nashik with independent Gurujis for poojas and religious rituals. By using them, you agree to these Terms.`,
  sections: [
    ["Our role", ["We are a booking platform. Gurujis are independent service providers, not our employees. We review the documents they submit, but we do not guarantee the outcome of any pooja or ritual."]],
    ["Accounts and eligibility", ["You must be at least 18 years old to create an account or make a booking.", "You sign in with your mobile number and an OTP. Keep your OTP private, give accurate information, and tell us if someone else uses your account."]],
    ["Bookings and payments", ["A slot is held for 10 minutes while you pay. A booking is confirmed only after payment succeeds.", "A convenience fee and an advance token are payable online to confirm your booking. The applicable amounts are shown before you pay.", "The remaining Dakshina is paid directly to the Guruji after the pooja. The fee shown at confirmation does not change for that booking.", "Check whether your booking is with or without Samagri. Share the Start OTP only when the Guruji has arrived."]],
    ["Cancellation and refunds", ["If you cancel more than 24 hours before the pooja, your advance token is refunded in full.", "If you cancel within 24 hours, the advance token is given to the Guruji as compensation.", "If the Guruji cancels, you get a full refund of the amount paid online, and we will try to arrange another Guruji for you."]],
    ["Terms for Gurujis", ["Gurujis must provide genuine identity and qualification details, keep fees and availability up to date, and honour confirmed bookings.", "Listing is free during the launch offer. Paid subscription plans may be introduced later and will be shown to you before any charge."]],
    ["Acceptable use", ["Do not post false reviews, harass others, misuse chat or calls, bypass the platform to avoid fees, copy our content, or use the service unlawfully.", "We may suspend or remove accounts that break these Terms."]],
    ["Liability", ["To the extent the law allows, we are not liable for indirect losses or for the acts of users or Gurujis, and our total liability for a booking is limited to the amount you paid us for it. Nothing here limits your rights under consumer protection law."]],
    ["Law and changes", ["These Terms are governed by the laws of India, and courts in Nashik have jurisdiction, subject to any rights you have to approach a consumer commission.", "We may update these Terms. The date above shows the latest version."]],
    ["Complaints and contact", [`Write to our Grievance Officer at ${EMAIL}. We aim to acknowledge complaints within 48 hours and resolve them within one month.`]],
  ],
};

const introMr = "या अटी माझे गुरुजी वेबसाइट आणि मोबाईल ॲपला लागू होतात, जे नाशिकमधील कुटुंबांना पूजा व धार्मिक विधींसाठी स्वतंत्र गुरुजींशी जोडतात. त्यांचा वापर करून तुम्ही या अटींना सहमती देता.";
const sectionsMr = [
  [
    "आमची भूमिका",
    [
      "आम्ही एक बुकिंग प्लॅटफॉर्म आहोत. गुरुजी हे स्वतंत्र सेवा देणारे आहेत, आमचे कर्मचारी नाहीत. ते सादर करतात ती कागदपत्रे आम्ही तपासतो, पण कोणत्याही पूजा किंवा विधीच्या फलप्राप्तीची हमी देत नाही."
    ]
  ],
  [
    "खाते आणि पात्रता",
    [
      "खाते तयार करण्यासाठी किंवा बुकिंग करण्यासाठी तुमचे वय किमान १८ वर्षे असणे आवश्यक आहे.",
      "तुम्ही मोबाईल क्रमांक आणि OTP वापरून साइन इन करता. OTP गुप्त ठेवा, अचूक माहिती द्या आणि इतर कोणी तुमचे खाते वापरत असल्यास आम्हाला कळवा."
    ]
  ],
  [
    "बुकिंग आणि पेमेंट",
    [
      "तुम्ही पैसे भरत असताना वेळ १० मिनिटांसाठी राखीव ठेवली जाते. पेमेंट यशस्वी झाल्यावरच बुकिंग निश्चित होते.",
      "बुकिंग निश्चित करण्यासाठी सुविधा शुल्क आणि आगाऊ टोकन ऑनलाइन भरावे लागते. लागू रक्कम पैसे भरण्यापूर्वी दाखवली जाते.",
      "उरलेली दक्षिणा पूजेनंतर थेट गुरुजींना द्यावी. निश्चितीच्या वेळी दाखवलेले शुल्क त्या बुकिंगसाठी बदलत नाही.",
      "तुमचे बुकिंग साहित्यासह आहे की साहित्याशिवाय ते तपासा. गुरुजी पोहोचल्यावरच स्टार्ट OTP सांगा."
    ]
  ],
  [
    "रद्द करणे आणि परतावा",
    [
      "पूजेच्या २४ तासांपेक्षा आधी रद्द केल्यास आगाऊ टोकन पूर्ण परत मिळते.",
      "२४ तासांच्या आत रद्द केल्यास आगाऊ टोकन भरपाई म्हणून गुरुजींना दिले जाते.",
      "गुरुजींनी रद्द केल्यास ऑनलाइन भरलेली पूर्ण रक्कम परत मिळते आणि आम्ही दुसऱ्या गुरुजींची व्यवस्था करण्याचा प्रयत्न करू."
    ]
  ],
  [
    "गुरुजींसाठी अटी",
    [
      "गुरुजींनी खरी ओळख व पात्रतेची माहिती द्यावी, शुल्क व उपलब्धता अद्ययावत ठेवावी आणि निश्चित झालेली बुकिंग पूर्ण करावी.",
      "सुरुवातीच्या ऑफरदरम्यान नोंदणी विनामूल्य आहे. पुढे सशुल्क सदस्यता योजना येऊ शकतात आणि कोणतेही शुल्क घेण्यापूर्वी त्या तुम्हाला दाखवल्या जातील."
    ]
  ],
  [
    "स्वीकार्य वापर",
    [
      "खोटे अभिप्राय देऊ नका, इतरांना त्रास देऊ नका, चॅट किंवा कॉलचा गैरवापर करू नका, शुल्क टाळण्यासाठी प्लॅटफॉर्मला बगल देऊ नका, आमचा मजकूर कॉपी करू नका किंवा सेवेचा बेकायदेशीर वापर करू नका.",
      "या अटी मोडणारी खाती आम्ही निलंबित किंवा बंद करू शकतो."
    ]
  ],
  [
    "जबाबदारी",
    [
      "कायद्याने परवानगी असलेल्या मर्यादेपर्यंत, अप्रत्यक्ष नुकसान किंवा वापरकर्ते व गुरुजींच्या कृतींसाठी आम्ही जबाबदार नाही. एका बुकिंगसाठी आमची एकूण जबाबदारी तुम्ही त्यासाठी आम्हाला दिलेल्या रकमेपुरती मर्यादित आहे. यातील काहीही ग्राहक संरक्षण कायद्यातील तुमच्या हक्कांना बाधा आणत नाही."
    ]
  ],
  [
    "कायदा आणि बदल",
    [
      "या अटींना भारताचे कायदे लागू होतात आणि नाशिकमधील न्यायालयांना अधिकारक्षेत्र आहे. ग्राहक आयोगाकडे जाण्याचा तुमचा हक्क कायम राहतो.",
      "आम्ही या अटींमध्ये बदल करू शकतो. वरील तारीख नवीनतम आवृत्ती दर्शवते."
    ]
  ],
  [
    "तक्रार आणि संपर्क",
    [
      "आमच्या तक्रार निवारण अधिकाऱ्यांना myguruji.nashik@gmail.com वर लिहा. ४८ तासांत पोच देण्याचा आणि एका महिन्यात तक्रार सोडवण्याचा आमचा प्रयत्न असतो."
    ]
  ]
];

const toId = (index) => `terms-${index}`;

const TermsAndConditions = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr";
  const marathiFont = isMarathi ? "font-['Mukta']" : "";
  const sections = isMarathi ? sectionsMr : terms.sections;
  const [active, setActive] = useState(toId(0));

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${terms.title} | My Guruji`;

    // Highlight the section that is currently on screen
    const onScroll = () => {
      let current = toId(0);
      terms.sections.forEach((_, i) => {
        const el = document.getElementById(toId(i));
        if (el && el.getBoundingClientRect().top <= 160) current = toId(i);
      });
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      document.title = previousTitle;
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Buttons instead of "#" links, so the app router does not leave this page
  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const contents = (
    <ul className="space-y-1">
      {sections.map(([heading], i) => (
        <li key={heading}>
          <button
            type="button"
            onClick={() => goTo(toId(i))}
            className={`w-full border-l-2 py-1.5 pl-3 text-left text-[13px] leading-5 transition-colors ${
              active === toId(i)
                ? "border-[#A05D22] font-bold text-[#A05D22]"
                : "border-[#EADBC8] text-[#6B4633] hover:text-[#A05D22]"
            }`}
          >
            {heading}
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <main className="bg-[#FFF8ED] text-left">
      <header className="bg-[#3A241A] px-5 py-6 text-center">
        <h1
          className={`!m-0 !text-3xl !font-extrabold !leading-snug !text-[#F5D9A8] sm:!text-4xl ${marathiFont}`}
        >
          {isMarathi ? terms.mr : terms.title}
        </h1>
        <p className="!mx-auto !mb-0 !mt-2 max-w-[620px] text-center text-sm leading-6 text-[#E9DACB] sm:text-[15px]">
          {isMarathi ? introMr : terms.intro}
        </p>
        <p className="!mb-0 !mt-1 text-center text-xs text-[#C9B29E]">{isMarathi ? "शेवटचा बदल" : "Last updated"}: {UPDATED}</p>
      </header>

      <div className="mx-auto grid max-w-[1100px] gap-8 px-5 py-10 lg:grid-cols-[240px_1fr] lg:gap-14 lg:py-14">
        <aside>
          <details className="rounded-xl border border-[#EADBC8] bg-white p-4 lg:hidden">
            <summary className="cursor-pointer text-sm font-bold text-[#3A2015]">
              {isMarathi ? "या पेजवर" : "On this page"}
            </summary>
            <div className="mt-3">{contents}</div>
          </details>
          <div className="sticky top-[113px] hidden lg:block">{contents}</div>
        </aside>

        <article className="min-w-0">
          {sections.map(([heading, points], index) => (
            <section
              key={heading}
              id={toId(index)}
              className="scroll-mt-[113px] border-b border-[#EADBC8] py-7 first:pt-0 last:border-b-0"
            >
              <h2 className="!m-0 !mb-4 flex items-center gap-3 !text-xl !font-bold !text-[#3A2015]">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4B477] bg-[#FFF4E5] text-[13px] text-[#A05D22]">
                  {index + 1}
                </span>
                {heading}
              </h2>
              <ul className="space-y-3 sm:pl-11">
                {points.map((point) => (
                  <li key={point} className="flex gap-3 text-[15px] leading-7 text-[#5E4838]">
                    {points.length > 1 && (
                      <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4B477]" />
                    )}
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </article>
      </div>
    </main>
  );
};

export default TermsAndConditions;