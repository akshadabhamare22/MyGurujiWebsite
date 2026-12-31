import { WHATSAPP_NUMBER, PHONE_DISPLAY } from "../siteConfig";
import { useState } from "react";
import { useLanguage } from "../LanguageContext";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

export default function Contact() {
  const isMarathi = useLanguage().language === "mr";
  const tr = (en, mr) => (isMarathi ? mr : en);
  const [form, setForm] = useState({
    userType: "Family / Devotee",
    name: "",
    mobile: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const text = `Name: ${form.name}\nMobile: ${form.mobile}\nUser Type: ${form.userType}\nEmail: ${form.email}\nMessage: ${form.message}`;

    // Falls back to email until the WhatsApp number is filled in siteConfig.js
    window.open(
      WHATSAPP_NUMBER
        ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
        : `mailto:myguruji.nashik@gmail.com?subject=Website enquiry&body=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <section id="contact" className="w-full bg-[#FBF6EE] py-16">
      <div className="mx-auto max-w-6xl px-5">
        {/* Heading */}
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-[#3A241A] sm:text-3xl">
            {tr("Contact Us", "संपर्क साधा")}
          </h2>
          <p className="mt-2 text-sm text-[#6B5A4E]">
            {tr("and we'll be happy to help.", "आम्हाला मदत करायला आनंद होईल.")}
          </p>
        </div>

        {/* Card */}
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E8D9C2] bg-white shadow-sm lg:grid-cols-[1fr_1.3fr]">
          {/* LEFT BROWN PANEL */}
          <div className="relative bg-[#6B4226] px-8 py-10 text-white">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10" />

            <p className="text-center text-[10px] font-semibold tracking-[2px] text-[#E8C994]">
              {tr("LET'S CONNECT", "आमच्याशी जोडले जा")}
            </p>

            <h3 className="mt-2 text-center text-2xl font-bold">
              {tr("We're Here to Help You.", "आम्ही तुमच्या मदतीसाठी आहोत.")}
            </h3>

            <p className="mx-auto mt-2 max-w-xs text-center text-xs leading-relaxed text-white/75">
              {tr("Reach out to us for enquiries, suggestions or assistance with our services.", "चौकशी, सूचना किंवा आमच्या सेवांसंबंधी मदतीसाठी आमच्याशी संपर्क साधा.")}
            </p>

            <ul className="mt-8 space-y-5">
              {/* Phone */}
              {PHONE_DISPLAY && (
<li className="flex items-start gap-3 text-left">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-[#F5D9A8]">
                  <Phone size={15} />
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <p className="text-[11px] text-white/70">{tr("Phone Number", "फोन नंबर")}</p>
                  <p className="break-all text-sm font-semibold text-white">
                    {PHONE_DISPLAY}
                  </p>
                </div>
              </li>
)}

              {/* Email */}
              <li className="flex items-start gap-3 text-left">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-[#F5D9A8]">
                  <Mail size={15} />
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <p className="text-[11px] text-white/70">{tr("Email Address", "ईमेल पत्ता")}</p>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=myguruji.nashik@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-sm font-semibold text-white hover:text-[#F5D9A8]"
                  >
                    myguruji.nashik@gmail.com
                  </a>
                </div>
              </li>

              {/* Location */}
              <li className="flex items-start gap-3 text-left">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-[#F5D9A8]">
                  <MapPin size={15} />
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <p className="text-[11px] text-white/70">{tr("Our Location", "आमचे स्थान")}</p>
                  <p className="text-sm font-semibold text-white">
                    {tr("Nashik, Maharashtra, India", "नाशिक, महाराष्ट्र, भारत")}
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-8 border-t border-white/15 pt-5">
              <div className="flex items-start gap-3 text-left">
                <Clock size={16} className="mt-0.5 shrink-0 text-[#F5D9A8]" />
                <div className="text-left">
                  <p className="text-xs font-semibold text-white">
                    {tr("We're Available", "आम्ही उपलब्ध आहोत")}
                  </p>
                  <p className="text-[11px] text-white/70">
                    {tr("Contact us for your enquiries.", "चौकशीसाठी आमच्याशी संपर्क साधा.")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT FORM PANEL */}
          <div className="px-6 py-10 sm:px-10">
            <div className="mb-7 text-center">
              <h3 className="text-xl font-bold text-[#3A241A] sm:text-2xl">
                {tr("Send Us a Message", "आम्हाला संदेश पाठवा")}
              </h3>
              <p className="mt-1 text-xs text-[#6B5A4E]">
                {tr("Fill in the details below and we'll get back to you.", "खालील माहिती भरा, आम्ही तुमच्याशी संपर्क करू.")}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              <fieldset className="text-left">
              <legend className="mb-1.5 block text-xs font-semibold text-[#3A241A]">
                {tr("I am a:", "मी आहे:")}
              </legend>
              <div className="flex flex-wrap gap-5">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-[#3A241A]">
                  <input type="radio" name="userType" value="Family / Devotee" checked={form.userType === "Family / Devotee"} onChange={handleChange} className="accent-[#A05D22]" />
                  {tr("Family / Devotee", "कुटुंब / भक्त")}
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-sm text-[#3A241A]">
                  <input type="radio" name="userType" value="Guruji / Purohit" checked={form.userType === "Guruji / Purohit"} onChange={handleChange} className="accent-[#A05D22]" />
                  {tr("Guruji / Purohit", "गुरुजी / पुरोहित")}
                </label>
              </div>
            </fieldset>

            {/* Name */}
              <div className="text-left">
                <label className="mb-1.5 block text-xs font-semibold text-[#3A241A]">
                  {tr("Your Name *", "तुमचे नाव *")}
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder={tr("Enter your full name", "तुमचे पूर्ण नाव लिहा")}
                  className="contact-input w-full rounded-xl px-4 py-3 text-sm"
                />
              </div>

              {/* Mobile + Email */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="text-left">
                  <label className="mb-1.5 block text-xs font-semibold text-[#3A241A]">
                    {tr("Mobile Number *", "मोबाईल क्रमांक *")}
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    value={form.mobile}
                    onChange={handleChange}
                    required
                    placeholder={tr("Enter mobile number", "मोबाईल क्रमांक लिहा")}
                    className="contact-input w-full rounded-xl px-4 py-3 text-sm"
                  />
                </div>

                <div className="text-left">
                  <label className="mb-1.5 block text-xs font-semibold text-[#3A241A]">
                    {tr("Email Address", "ईमेल पत्ता")}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder={tr("Enter email address", "ईमेल पत्ता लिहा")}
                    className="contact-input w-full rounded-xl px-4 py-3 text-sm"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="text-left">
                <label className="mb-1.5 block text-xs font-semibold text-[#3A241A]">
                  {tr("Your Message *", "तुमचा संदेश *")}
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  required
                  placeholder={tr("Write your message...", "तुमचा संदेश लिहा...")}
                  className="contact-input w-full resize-none rounded-xl px-4 py-3 text-sm"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#A86B32] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#8C5626]"
              >
                <MessageCircle size={16} />
                {tr("Send via WhatsApp", "WhatsApp वर पाठवा")}
                <ArrowRight size={16} />
              </button>

              <p className="text-center text-[11px] text-[#8C7B6B]">
                Your information will only be used to respond to your enquiry.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}