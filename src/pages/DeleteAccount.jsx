import LegalPage from "../components/LegalPage";

const EMAIL = "myguruji.nashik@gmail.com";

const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Delete my My Guruji account"
)}&body=${encodeURIComponent(
  "Registered mobile number:\nName:\nAccount type (Family / Guruji):"
)}`;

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

const DeleteAccount = () => (
  <LegalPage
    title="Delete Your Account"
    mr="तुमचे खाते हटवा"
    intro="Request deletion of your My Guruji app account and its data. You do not need to have the app installed."
    updated="31 December 2026"
    sections={sections}
  >
    <div className="pt-6 text-center">
      <a
        href={mailto}
        className="inline-block rounded-xl bg-[#A05D22] px-6 py-3 text-sm font-bold !text-white hover:bg-[#6B4226]"
      >
        Request account deletion
      </a>
      <p className="mt-3 text-sm text-[#6B4633]">
        If the button does not open your email app, write to {EMAIL}.
      </p>
    </div>
  </LegalPage>
);

export default DeleteAccount;