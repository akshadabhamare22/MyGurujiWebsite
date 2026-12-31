import { useEffect, useState } from "react";
import { useLanguage } from "../LanguageContext";

const UPDATED = "30 December 2026";
const COMPANY = "My Guruji";
const EMAIL = "myguruji.nashik@gmail.com";
const privacy = {
  title: "Privacy Policy",
  mr: "गोपनीयता धोरण",
  intro: `This policy explains what personal data ${COMPANY} collects through its website and mobile app, why we collect it, and the choices you have.`,
  sections: [
    ["Data we collect", ["Families: mobile number, name, address, map location, booking details, language choice, chat messages and reviews.", "Gurujis: name, photo, mobile number, experience, Pathshala, languages, service areas, fees, availability, Aadhaar and certificates.", "Payments: transaction details and status. UPI or card details are handled by the payment provider.", "Website and support: details you send through our contact form, and basic technical data such as IP address and browser type."]],
    ["How we use it", ["To sign you in, verify Gurujis, arrange and manage bookings, process payments and refunds, send alerts, give support, prevent fraud and meet legal duties.", "We process your data with your consent or as otherwise permitted by law."]],
    ["Who we share it with", ["The family and Guruji in a booking see the details needed to complete it, including the pooja address. Phone numbers are hidden before booking, and calls after booking are masked.", "Service providers for payments, SMS, WhatsApp, calling, maps and hosting receive only what they need.", "We may disclose data when the law requires it. We do not sell your personal data."]],
    ["Aadhaar documents", ["Aadhaar is used only to verify a Guruji’s identity, is visible only to authorised staff, and is never shown to families. Gurujis may mask the first eight digits of the number."]],
    ["Storage and security", ["We keep data only as long as needed for the purposes above or as required by law, then delete it.", "We use reasonable safeguards, but no system is completely secure. We will report data breaches as the law requires."]],
    ["Your rights", [`You can ask to see, correct or delete your data, withdraw consent, close your account or nominate someone to act for you. Email ${EMAIL}.`, "Some records, such as payment records, may be kept where the law requires.", "To delete your account and data, visit /delete-account on this website."]],
   // ["Children", ["The service is meant for adults. If a ritual involves a child, the parent or guardian makes the booking."]],
    ["Changes and complaints", [`We may update this policy and will show the new date above. Send privacy complaints to our Grievance Officer at ${EMAIL}. If your complaint is not resolved, you may approach the Data Protection Board of India as provided by law.`]],
  ],
};

const introMr = "माझे गुरुजी वेबसाइट आणि मोबाईल ॲपद्वारे कोणती वैयक्तिक माहिती गोळा करते, का करते आणि तुमच्याकडे कोणते पर्याय आहेत हे हे धोरण स्पष्ट करते.";
const sectionsMr = [
  [
    "आम्ही गोळा करत असलेली माहिती",
    [
      "कुटुंबे: मोबाईल क्रमांक, नाव, पत्ता, नकाशावरील स्थान, बुकिंग तपशील, भाषेची निवड, चॅट संदेश आणि अभिप्राय.",
      "गुरुजी: नाव, फोटो, मोबाईल क्रमांक, अनुभव, पाठशाळा, भाषा, सेवा क्षेत्रे, शुल्क, उपलब्धता, आधार आणि प्रमाणपत्रे.",
      "पेमेंट: व्यवहाराचा तपशील आणि स्थिती. UPI किंवा कार्डची माहिती पेमेंट सेवा पुरवठादार हाताळतो.",
      "वेबसाइट आणि सहाय्य: संपर्क फॉर्मद्वारे पाठवलेली माहिती आणि IP पत्ता व ब्राउझरचा प्रकार यांसारखी मूलभूत तांत्रिक माहिती."
    ]
  ],
  [
    "आम्ही माहिती कशी वापरतो",
    [
      "साइन इन, गुरुजींची पडताळणी, बुकिंग व्यवस्थापन, पेमेंट व परतावा, सूचना पाठवणे, सहाय्य, फसवणूक रोखणे आणि कायदेशीर कर्तव्ये पार पाडणे यासाठी.",
      "तुमच्या संमतीने किंवा कायद्याने परवानगी असल्याप्रमाणे आम्ही माहितीवर प्रक्रिया करतो."
    ]
  ],
  [
    "माहिती कोणाला दिली जाते",
    [
      "बुकिंगमधील कुटुंब आणि गुरुजींना पूजेच्या पत्त्यासह आवश्यक तपशील दिसतात. बुकिंगपूर्वी फोन क्रमांक लपवलेले असतात आणि बुकिंगनंतरचे कॉल मास्क केलेले असतात.",
      "पेमेंट, SMS, WhatsApp, कॉलिंग, नकाशे आणि होस्टिंग सेवा पुरवठादारांना फक्त आवश्यक माहिती मिळते.",
      "कायद्याने आवश्यक असल्यास आम्ही माहिती उघड करू शकतो. आम्ही तुमची वैयक्तिक माहिती विकत नाही."
    ]
  ],
  [
    "आधार कागदपत्रे",
    [
      "आधारचा वापर फक्त गुरुजींच्या ओळख पडताळणीसाठी होतो. तो फक्त अधिकृत कर्मचाऱ्यांना दिसतो आणि कुटुंबांना कधीही दाखवला जात नाही. गुरुजी क्रमांकाचे पहिले आठ अंक झाकू शकतात."
    ]
  ],
  [
    "साठवणूक आणि सुरक्षा",
    [
      "वरील हेतूंसाठी आवश्यक किंवा कायद्याने आवश्यक तेवढाच काळ आम्ही माहिती ठेवतो आणि नंतर हटवतो.",
      "आम्ही योग्य सुरक्षा उपाय वापरतो, पण कोणतीही प्रणाली पूर्णपणे सुरक्षित नसते. माहितीच्या उल्लंघनाची नोंद आम्ही कायद्यानुसार करू."
    ]
  ],
  [
    "तुमचे हक्क",
    [
      "तुम्ही तुमची माहिती पाहणे, दुरुस्त करणे किंवा हटवणे, संमती मागे घेणे, खाते बंद करणे किंवा तुमच्या वतीने कोणाची नियुक्ती करणे याची विनंती करू शकता. myguruji.nashik@gmail.com वर ईमेल करा.",
      "पेमेंट नोंदींसारख्या काही नोंदी कायद्याने आवश्यक असल्यास ठेवल्या जाऊ शकतात.",
      "खाते आणि माहिती हटवण्यासाठी या वेबसाइटवरील /delete-account पेजला भेट द्या."
    ]
  ],
  [
    "बदल आणि तक्रारी",
    [
      "आम्ही हे धोरण अद्ययावत करू शकतो आणि नवीन तारीख वर दाखवू. गोपनीयतेविषयी तक्रारी आमच्या तक्रार निवारण अधिकाऱ्यांना myguruji.nashik@gmail.com वर पाठवा. तक्रारीचे निराकरण न झाल्यास कायद्यानुसार भारतीय डेटा संरक्षण मंडळाकडे दाद मागता येते."
    ]
  ]
];

const toId = (index) => `privacy-${index}`;

const PrivacyPolicy = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr";
  const marathiFont = isMarathi ? "font-['Mukta']" : "";
  const sections = isMarathi ? sectionsMr : privacy.sections;
  const [active, setActive] = useState(toId(0));

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${privacy.title} | My Guruji`;

    // Highlight the section that is currently on screen
    const onScroll = () => {
      let current = toId(0);
      privacy.sections.forEach((_, i) => {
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
          {isMarathi ? privacy.mr : privacy.title}
        </h1>
        <p className="!mx-auto !mb-0 !mt-2 max-w-[620px] text-center text-sm leading-6 text-[#E9DACB] sm:text-[15px]">
          {isMarathi ? introMr : privacy.intro}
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

export default PrivacyPolicy;