import LegalPage from "../components/LegalPage";

const EMAIL = "myguruji.nashik@gmail.com";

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
    sections={sections}
  />
);

export default RefundPolicy;