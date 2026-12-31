import LegalPage from "../components/LegalPage";
import { useLanguage } from "../LanguageContext";

const EMAIL = "myguruji.nashik@gmail.com";

const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Delete my My Guruji account"
)}&body=${encodeURIComponent(
  "Registered mobile number:\nName:\nAccount type (Family / Guruji):"
)}`;

const sectionsMr = [
  [
    "हटवण्याची विनंती कशी करावी",
    [
      "myguruji.nashik@gmail.com वर \"Delete my My Guruji account\" या विषयासह ईमेल करा, किंवा खालील बटण वापरा.",
      "तुमचा नोंदणीकृत मोबाईल क्रमांक, नाव आणि तुम्ही कुटुंब की गुरुजी वापरकर्ता आहात ते लिहा.",
      "खाते हटवण्यापूर्वी ते तुमचेच असल्याची आम्ही पडताळणी करू. आम्ही कधीही UPI PIN किंवा कार्ड तपशील विचारणार नाही.",
      "पडताळणी झालेल्या विनंत्या आम्ही ३० दिवसांत पूर्ण करून उत्तराद्वारे कळवतो."
    ]
  ],
  [
    "आम्ही हटवत असलेली माहिती",
    [
      "तुमचे प्रोफाइल: नाव, मोबाईल क्रमांक, फोटो, पत्ता, नकाशावरील स्थान आणि भाषेची निवड.",
      "चॅट संदेश आणि अभिप्राय.",
      "गुरुजींसाठी: परिचय, अनुभव, सेवा क्षेत्रे, शुल्क, उपलब्धता, आधार आणि प्रमाणपत्रे."
    ]
  ],
  [
    "आम्ही ठेवू शकतो ती माहिती",
    [
      "कर, लेखा किंवा इतर कायद्यांनुसार आवश्यक तेवढ्या काळासाठी बुकिंग, पेमेंट आणि परताव्याच्या नोंदी.",
      "प्रलंबित वाद सोडवण्यासाठी किंवा फसवणुकीच्या तपासासाठी आवश्यक माहिती, ते निकाली निघेपर्यंतच."
    ]
  ],
  [
    "खाते हटवण्यापूर्वी",
    [
      "आगामी बुकिंग पूर्ण करा किंवा रद्द करा. रद्द करणे आणि परताव्याचे नियम लागू होतात.",
      "खाते हटवणे कायमस्वरूपी आहे. ॲप अनइन्स्टॉल केल्याने खाते हटत नाही."
    ]
  ]
];

const sections = [
  ["How to request deletion", [
    `Email ${EMAIL} with the subject "Delete my My Guruji account", or use the button below.`,
    "Include your registered mobile number, name and whether you are a Family or Guruji user.",
    "We will verify that the account is yours before deleting it. We will never ask for your UPI PIN or card details.",
    "We complete verified requests within 30 days and confirm by reply.",
  ]],
  ["Data we delete", [
    "Your profile: name, mobile number, photo, address, map location and language choice.",
    "Chat messages and reviews.",
    "For Gurujis: bio, experience, service areas, fees, availability, Aadhaar and certificates.",
  ]],
  ["Data we may keep", [
    "Booking, payment and refund records, for as long as tax, accounting or other laws require.",
    "Information needed to settle an open dispute or investigate fraud, only until it is resolved.",
  ]],
  ["Before you delete", [
    "Complete or cancel any upcoming booking. Cancellation and refund rules apply.",
    "Deletion is permanent. Uninstalling the app does not delete your account.",
  ]],
];

const DeleteAccount = () => {
  const isMarathi = useLanguage().language === "mr";

  return (
  <LegalPage
    title="Delete Your Account"
    mr="तुमचे खाते हटवा"
    intro="Request deletion of your My Guruji app account and its data. You do not need to have the app installed."
    updated="31 December 2026"
    introMr="तुमचे माझे गुरुजी ॲप खाते आणि त्यातील माहिती हटवण्याची विनंती करा. त्यासाठी ॲप इन्स्टॉल असण्याची गरज नाही."
    sections={sections}
    sectionsMr={sectionsMr}
  >
    <div className="pt-6 text-center">
      <a
        href={mailto}
        className="inline-block rounded-xl bg-[#A05D22] px-6 py-3 text-sm font-bold !text-white hover:bg-[#6B4226]"
      >
        {isMarathi ? "खाते हटवण्याची विनंती करा" : "Request account deletion"}
      </a>
      <p className="mt-3 text-sm text-[#6B4633]">
        {isMarathi ? "बटणाने ईमेल ॲप उघडले नाही तर या पत्त्यावर लिहा: " : "If the button does not open your email app, write to "}
        {EMAIL}
      </p>
    </div>
  </LegalPage>
  );
};

export default DeleteAccount;