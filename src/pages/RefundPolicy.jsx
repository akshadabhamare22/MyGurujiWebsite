import LegalPage from "../components/LegalPage";

const EMAIL = "myguruji.nashik@gmail.com";

const sectionsMr = [
  [
    "तुम्ही ऑनलाइन काय भरता",
    [
      "बुकिंग निश्चित करण्यासाठी तुम्ही सुविधा शुल्क आणि आगाऊ टोकन भरता. लागू रक्कम पैसे भरण्यापूर्वी दाखवली जाते.",
      "उरलेली दक्षिणा पूजेनंतर थेट गुरुजींना द्यावी."
    ]
  ],
  [
    "तुम्ही रद्द केल्यास",
    [
      "पूजेच्या २४ तासांपेक्षा आधी: आगाऊ टोकन १००% परत मिळते.",
      "पूजेच्या २४ तास किंवा त्याहून कमी आधी: आगाऊ टोकन परत मिळत नाही. ते भरपाई म्हणून गुरुजींना दिले जाते.",
      "तुम्ही रद्द केल्यास सुविधा शुल्क परत मिळत नाही."
    ]
  ],
  [
    "गुरुजींनी रद्द केल्यास",
    [
      "सुविधा शुल्कासह ऑनलाइन भरलेली १००% रक्कम परत मिळते.",
      "आमची टीम प्राधान्याने दुसऱ्या गुरुजींची व्यवस्था करेल."
    ]
  ],
  [
    "परतावा कसा मिळतो",
    [
      "परतावा आमच्या पेमेंट भागीदारामार्फत मूळ पेमेंट पद्धतीवर जमा होतो.",
      "बँकेनुसार तो साधारणपणे ५ ते ७ कामकाजाच्या दिवसांत मिळतो."
    ]
  ],
  [
    "पेमेंटमधील अडचणी",
    [
      "पैसे कापले गेले पण बुकिंग निश्चित झाले नाही, किंवा दोनदा पैसे कापले गेले, तर तुमचा मोबाईल क्रमांक व पेमेंट संदर्भासह myguruji.nashik@gmail.com वर ईमेल करा."
    ]
  ]
];

const sections = [
  ["What you pay online", [
    "To confirm a booking, you pay a convenience fee and an advance token. The exact amounts are shown before you pay.",
    "The remaining Dakshina is paid directly to the Guruji after the pooja.",
  ]],
  ["If you cancel", [
    "More than 24 hours before the pooja: 100% of your advance token is refunded.",
    "24 hours or less before the pooja: the advance token is not refunded. It goes to the Guruji as compensation.",
    "The convenience fee is not refunded when you cancel.",
  ]],
  ["If the Guruji cancels", [
    "You get a 100% refund of the amount you paid online, including the convenience fee.",
    "Our team will give priority to arranging another Guruji for you.",
  ]],
  ["How refunds are paid", [
    "Refunds go back to the original payment method through our payment partner.",
    "They usually reach you within 5 to 7 working days, depending on your bank.",
  ]],
  ["Payment problems", [
    `If money was debited but your booking was not confirmed, or you were charged twice, email ${EMAIL} with your mobile number and payment reference.`,
  ]],
];

const RefundPolicy = () => (
  <LegalPage
    title="Cancellation & Refund Policy"
    mr="रद्द करणे आणि परतावा धोरण"
    intro="How cancellations and refunds work for pooja bookings made on My Guruji."
    updated="31 December 2026"
    introMr="माझे गुरुजी वरील पूजा बुकिंगसाठी रद्द करणे आणि परतावा कसा होतो."
    sections={sections}
    sectionsMr={sectionsMr}
  />
);

export default RefundPolicy;