// import { useState } from "react";
// import {
//   Phone,
//   Mail,
//   MapPin,
//   ArrowRight,
//   MessageCircle,
//   Clock,
//   CheckCircle2,
// } from "lucide-react";

// import { useLanguage } from "../LanguageContext";

// const Contact = () => {
//   const { language } = useLanguage();
//   const isMarathi = language === "mr";

//   const [formData, setFormData] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     message: "",
//   });

//   const [submitted, setSubmitted] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const whatsappNumber = "91XXXXXXXXXX"; // Replace with actual WhatsApp number

//     const message = `
// ${isMarathi ? "नवीन संपर्क विनंती" : "New Contact Enquiry"}

// ${isMarathi ? "नाव" : "Name"}: ${formData.name}
// ${isMarathi ? "मोबाईल" : "Mobile"}: ${formData.phone}
// ${isMarathi ? "ईमेल" : "Email"}: ${formData.email}

// ${isMarathi ? "संदेश" : "Message"}:
// ${formData.message}
//     `;

//     const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
//       message
//     )}`;

//     window.open(url, "_blank");
//     setSubmitted(true);
//   };

//   const contactDetails = [
//     {
//       icon: Phone,
//       title: isMarathi ? "फोन नंबर" : "Phone Number",
//       value: "+91 XXXXX XXXXX",
//       link: "tel:+91XXXXXXXXXX",
//     },
//     {
//       icon: Mail,
//       title: isMarathi ? "ईमेल पत्ता" : "Email Address",
//       value: "myguruji.nashik@gmail.com",
//       link: "mailto:myguruji.nashik@gmail.com",
//     },
//     {
//       icon: MapPin,
//       title: isMarathi ? "आमचे स्थान" : "Our Location",
//       value: isMarathi ? "नाशिक, महाराष्ट्र, भारत" : "Nashik, Maharashtra, India",
//       link: "https://maps.google.com/?q=Nashik,Maharashtra",
//     },
//   ];

//   return (
//     <section
//       id="contact"
//       className="relative overflow-hidden bg-[#FFFEFA] px-5 py-14 lg:px-10 lg:py-16"
//     >
//       {/* Background Decorations */}
//       <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#D4B477]/10 blur-3xl" />
//       <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#A05D22]/10 blur-3xl" />

//       <div className="relative z-10 mx-auto max-w-[1200px]">

//         {/* Heading - Minimal & Centered */}
//         <div className="mx-auto mb-8 flex max-w-[800px] flex-col items-center justify-center text-center">

//           <div
//             className={`mb-2.5 inline-flex items-center justify-center gap-2 text-[13px] font-bold text-[#A05D22] ${
//               isMarathi ? "font-['Mukta'] tracking-normal" : "tracking-wider"
//             }`}
//           >
//             <span className="h-px w-7 bg-[#D4B477]" />
//             {isMarathi ? "संपर्क साधा" : "GET IN TOUCH"}
//             <span className="h-px w-7 bg-[#D4B477]" />
//           </div>

//           <h2
//             className={`mb-2 text-center font-extrabold ${
//               isMarathi
//                 ? "font-['Mukta'] text-[22px] leading-[1.65] sm:text-[27px] lg:text-[31px]"
//                 : "text-[28px] leading-[1.15] sm:text-[34px] lg:text-[38px]"
//             }`}
//             style={{ color: "#3A2015" }}
//           >
//             {isMarathi ? (
//               <>
//                 <span className="block" style={{ color: "#3A2015" }}>
//                   आम्हाला संपर्क करा,
//                 </span>
//                 <span className="block" style={{ color: "#A05D22" }}>
//                   आम्ही मदतीसाठी आहोत.
//                 </span>
//               </>
//             ) : (
//               <>
//                 <span className="block" style={{ color: "#3A2015" }}>
//                   We'd Love to
//                 </span>
//                 <span className="block" style={{ color: "#A05D22" }}>
//                   Hear From You.
//                 </span>
//               </>
//             )}
//           </h2>

//           <p
//             className={`mx-auto max-w-[500px] text-center text-[13.5px] font-semibold leading-[1.75] sm:text-[14.5px] ${
//               isMarathi ? "font-['Mukta']" : ""
//             }`}
//             style={{ color: "#3A2015" }}
//           >
//             {isMarathi
//               ? "पूजा बुकिंग, सेवा किंवा इतर माहितीसाठी आमच्याशी संपर्क साधा."
//               : "Have questions about pooja bookings or our services? Send us a message and we'll be happy to help."}
//           </p>
//         </div>

//         {/* Contact Layout - Minimal Grid */}
//         <div className="grid overflow-hidden rounded-[24px] border border-[#EADBC8] bg-white shadow-[0_16px_40px_rgba(74,48,37,0.06)] lg:grid-cols-[0.85fr_1.15fr]">

//           {/* Left Contact Information */}
//           <div className="relative overflow-hidden bg-[#6B4633] px-6 py-8 text-white sm:px-8 sm:py-10">

//             <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
//             <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10" />

//             <div className="relative z-10">

//               <div
//                 className={`mb-2 text-[11px] font-bold text-[#E6C89D] ${
//                   isMarathi ? "font-['Mukta'] tracking-normal" : "tracking-[2px]"
//                 }`}
//               >
//                 {isMarathi ? "आमच्याशी जोडले जा" : "LET'S CONNECT"}
//               </div>

//               <h3
//                 className={`text-[19px] font-bold sm:text-[22px] ${
//                   isMarathi
//                     ? "font-['Mukta'] leading-[1.65]"
//                     : "leading-snug"
//                 }`}
//               >
//                 {isMarathi
//                   ? "तुमच्या प्रत्येक प्रश्नासाठी आम्ही येथे आहोत."
//                   : "We're Here to Help You."}
//               </h3>

//               <p
//                 className={`mt-3 max-w-[320px] text-[13px] leading-[1.75] text-white/75 ${
//                   isMarathi ? "font-['Mukta']" : ""
//                 }`}
//               >
//                 {isMarathi
//                   ? "तुमच्या शंका, सूचना किंवा सेवांसंबंधी माहितीसाठी आमच्याशी मोकळेपणाने संपर्क साधा."
//                   : "Reach out to us for enquiries, suggestions or assistance with our services."}
//               </p>

//               {/* Contact Details */}
//               <div className="mt-7 space-y-5">

//                 {contactDetails.map((item) => {
//                   const Icon = item.icon;

//                   return (
//                     <a
//                       key={item.title}
//                       href={item.link}
//                       target={item.icon === MapPin ? "_blank" : undefined}
//                       rel={item.icon === MapPin ? "noreferrer" : undefined}
//                       className="group flex items-start gap-3.5"
//                     >
//                       <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-[#E6C89D] transition-all duration-300 group-hover:bg-[#E6C89D] group-hover:text-[#6B4633]">
//                         <Icon size={17} />
//                       </div>

//                       <div>
//                         <p
//                           className={`text-[11px] font-medium text-white/65 ${
//                             isMarathi ? "font-['Mukta']" : ""
//                           }`}
//                         >
//                           {item.title}
//                         </p>

//                         <p className="mt-0.5 text-[13px] font-semibold text-white transition-colors group-hover:text-[#E6C89D]">
//                           {item.value}
//                         </p>
//                       </div>
//                     </a>
//                   );
//                 })}

//               </div>

//               {/* Working Hours */}
//               <div className="mt-8 border-t border-white/15 pt-5">
//                 <div className="flex items-center gap-2.5">
//                   <Clock size={17} className="text-[#E6C89D]" />

//                   <div>
//                     <p
//                       className={`text-[13px] font-semibold ${
//                         isMarathi ? "font-['Mukta']" : ""
//                       }`}
//                     >
//                       {isMarathi ? "संपर्कासाठी उपलब्ध" : "We're Available"}
//                     </p>

//                     <p
//                       className={`mt-0.5 text-[11px] text-white/65 ${
//                         isMarathi ? "font-['Mukta']" : ""
//                       }`}
//                     >
//                       {isMarathi
//                         ? "तुमच्या चौकशीसाठी आमच्याशी संपर्क साधा."
//                         : "Contact us for your enquiries."}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//             </div>
//           </div>

//           {/* Right Contact Form - Minimal */}
//           <div className="px-6 py-8 sm:px-8 sm:py-10">

//             <h3
//               className={`text-[19px] font-bold sm:text-[21px] ${
//                 isMarathi ? "font-['Mukta'] leading-[1.65]" : ""
//               }`}
//               style={{ color: "#3A2015" }}
//             >
//               {isMarathi ? "आम्हाला संदेश पाठवा" : "Send Us a Message"}
//             </h3>

//             <p
//               className={`mt-1.5 text-[13px] font-medium ${
//                 isMarathi ? "font-['Mukta']" : ""
//               }`}
//               style={{ color: "#5E4838" }}
//             >
//               {isMarathi
//                 ? "खालील माहिती भरा. आम्ही लवकरच तुमच्याशी संपर्क साधू."
//                 : "Fill in the details below and we'll get back to you."}
//             </p>

//             {submitted ? (
//               <div className="mt-7 rounded-xl border border-[#DCE9DD] bg-[#F3F9F3] p-6 text-center">
//                 <CheckCircle2 size={38} className="mx-auto text-[#397A52]" />

//                 <h4
//                   className={`mt-3 text-base font-bold text-[#397A52] ${
//                     isMarathi ? "font-['Mukta']" : ""
//                   }`}
//                 >
//                   {isMarathi ? "धन्यवाद!" : "Thank You!"}
//                 </h4>

//                 <p
//                   className={`mt-1.5 text-[13px] leading-[1.6] text-[#5E4838] ${
//                     isMarathi ? "font-['Mukta']" : ""
//                   }`}
//                 >
//                   {isMarathi
//                     ? "तुमचा संदेश WhatsApp वर पाठवण्यासाठी नवीन टॅब उघडला आहे."
//                     : "A new tab has opened to send your message through WhatsApp."}
//                 </p>

//                 <button
//                   type="button"
//                   onClick={() => {
//                     setFormData({
//                       name: "",
//                       phone: "",
//                       email: "",
//                       message: "",
//                     });
//                     setSubmitted(false);
//                   }}
//                   className={`mt-4 text-[13px] font-bold text-[#A05D22] hover:underline ${
//                     isMarathi ? "font-['Mukta']" : ""
//                   }`}
//                 >
//                   {isMarathi ? "नवीन संदेश पाठवा" : "Send Another Message"}
//                 </button>
//               </div>
//             ) : (
//               <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">

//                 {/* Name */}
//                 <div>
//                   <label
//                     className={`mb-1.5 block text-[12.5px] font-semibold ${
//                       isMarathi ? "font-['Mukta']" : ""
//                     }`}
//                     style={{ color: "#42291F" }}
//                   >
//                     {isMarathi ? "तुमचे नाव" : "Your Name"} *
//                   </label>

//                   <input
//                     type="text"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     placeholder={isMarathi ? "तुमचे पूर्ण नाव" : "Enter your name"}
//                     required
//                     className={`w-full rounded-lg border border-[#EADBC8] bg-[#FFFEFA] px-3.5 py-2.5 text-[13px] text-[#3A2015] outline-none transition focus:border-[#A05D22] focus:ring-2 focus:ring-[#A05D22]/10 ${
//                       isMarathi ? "font-['Mukta']" : ""
//                     }`}
//                   />
//                 </div>

//                 {/* Phone and Email */}
//                 <div className="grid gap-3.5 sm:grid-cols-2">

//                   <div>
//                     <label
//                       className={`mb-1.5 block text-[12.5px] font-semibold ${
//                         isMarathi ? "font-['Mukta']" : ""
//                       }`}
//                       style={{ color: "#42291F" }}
//                     >
//                       {isMarathi ? "मोबाईल नंबर" : "Mobile Number"} *
//                     </label>

//                     <input
//                       type="tel"
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       placeholder="98765 43210"
//                       pattern="[0-9+\-\s]{10,15}"
//                       required
//                       className="w-full rounded-lg border border-[#EADBC8] bg-[#FFFEFA] px-3.5 py-2.5 text-[13px] text-[#3A2015] outline-none transition focus:border-[#A05D22] focus:ring-2 focus:ring-[#A05D22]/10"
//                     />
//                   </div>

//                   <div>
//                     <label
//                       className={`mb-1.5 block text-[12.5px] font-semibold ${
//                         isMarathi ? "font-['Mukta']" : ""
//                       }`}
//                       style={{ color: "#42291F" }}
//                     >
//                       {isMarathi ? "ईमेल" : "Email Address"}
//                     </label>

//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       placeholder="example@email.com"
//                       className="w-full rounded-lg border border-[#EADBC8] bg-[#FFFEFA] px-3.5 py-2.5 text-[13px] text-[#3A2015] outline-none transition focus:border-[#A05D22] focus:ring-2 focus:ring-[#A05D22]/10"
//                     />
//                   </div>
//                 </div>

//                 {/* Message */}
//                 <div>
//                   <label
//                     className={`mb-1.5 block text-[12.5px] font-semibold ${
//                       isMarathi ? "font-['Mukta']" : ""
//                     }`}
//                     style={{ color: "#42291F" }}
//                   >
//                     {isMarathi ? "तुमचा संदेश" : "Your Message"} *
//                   </label>

//                   <textarea
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     rows="3"
//                     placeholder={
//                       isMarathi
//                         ? "तुमची चौकशी येथे लिहा..."
//                         : "Write your message here..."
//                     }
//                     required
//                     className={`w-full resize-none rounded-lg border border-[#EADBC8] bg-[#FFFEFA] px-3.5 py-2.5 text-[13px] text-[#3A2015] outline-none transition focus:border-[#A05D22] focus:ring-2 focus:ring-[#A05D22]/10 ${
//                       isMarathi ? "font-['Mukta']" : ""
//                     }`}
//                   />
//                 </div>

//                 {/* Submit - Hero/About प्रमाणेच slim gradient */}
//                 <button
//                   type="submit"
//                   className={`group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A05D22] to-[#B87532] px-4 py-2.5 text-[12.5px] font-bold text-white shadow-[0_6px_16px_rgba(160,93,34,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(160,93,34,0.35)] ${
//                     isMarathi ? "font-['Mukta']" : ""
//                   }`}
//                 >
//                   <MessageCircle size={15} />
//                   {isMarathi ? "WhatsApp वर संदेश पाठवा" : "Send via WhatsApp"}
//                   <ArrowRight
//                     size={14}
//                     className="transition-transform duration-300 group-hover:translate-x-0.5"
//                   />
//                 </button>

//                 <p
//                   className={`text-center text-[11px] text-[#8B7566] ${
//                     isMarathi ? "font-['Mukta']" : ""
//                   }`}
//                 >
//                   {isMarathi
//                     ? "तुमची माहिती फक्त तुमच्या चौकशीसाठी वापरली जाईल."
//                     : "Your information will only be used to respond to your enquiry."}
//                 </p>

//               </form>
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;


import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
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

    const text = `Name: ${form.name}%0AMobile: ${form.mobile}%0AEmail: ${form.email}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/91XXXXXXXXXX?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="w-full bg-[#FBF6EE] py-16">
      <div className="mx-auto max-w-6xl px-5">
        {/* Heading */}
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-[#3A241A] sm:text-3xl">
            Contact Us
          </h2>
          <p className="mt-2 text-sm text-[#6B5A4E]">
            and we&apos;ll be happy to help.
          </p>
        </div>

        {/* Card */}
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E8D9C2] bg-white shadow-sm lg:grid-cols-[1fr_1.3fr]">
          {/* LEFT BROWN PANEL */}
          <div className="relative bg-[#6B4226] px-8 py-10 text-white">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10" />

            <p className="text-center text-[10px] font-semibold tracking-[2px] text-[#E8C994]">
              LET&apos;S CONNECT
            </p>

            <h3 className="mt-2 text-center text-2xl font-bold">
              We&apos;re Here to Help You.
            </h3>

            <p className="mx-auto mt-2 max-w-xs text-center text-xs leading-relaxed text-white/75">
              Reach out to us for enquiries, suggestions or assistance with our
              services.
            </p>

            <ul className="mt-8 space-y-5">
              {/* Phone */}
              <li className="flex items-start gap-3 text-left">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-[#F5D9A8]">
                  <Phone size={15} />
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <p className="text-[11px] text-white/70">Phone Number</p>
                  <p className="break-all text-sm font-semibold text-white">
                    +91 XXXXX XXXXX
                  </p>
                </div>
              </li>

              {/* Email */}
              <li className="flex items-start gap-3 text-left">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-[#F5D9A8]">
                  <Mail size={15} />
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <p className="text-[11px] text-white/70">Email Address</p>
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
                  <p className="text-[11px] text-white/70">Our Location</p>
                  <p className="text-sm font-semibold text-white">
                    Nashik, Maharashtra, India
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-8 border-t border-white/15 pt-5">
              <div className="flex items-start gap-3 text-left">
                <Clock size={16} className="mt-0.5 shrink-0 text-[#F5D9A8]" />
                <div className="text-left">
                  <p className="text-xs font-semibold text-white">
                    We&apos;re Available
                  </p>
                  <p className="text-[11px] text-white/70">
                    Contact us for your enquiries.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT FORM PANEL */}
          <div className="px-6 py-10 sm:px-10">
            <div className="mb-7 text-center">
              <h3 className="text-xl font-bold text-[#3A241A] sm:text-2xl">
                Send Us a Message
              </h3>
              <p className="mt-1 text-xs text-[#6B5A4E]">
                Fill in the details below and we&apos;ll get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              {/* Name */}
              <div className="text-left">
                <label className="mb-1.5 block text-xs font-semibold text-[#3A241A]">
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                  className="contact-input w-full rounded-xl px-4 py-3 text-sm"
                />
              </div>

              {/* Mobile + Email */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="text-left">
                  <label className="mb-1.5 block text-xs font-semibold text-[#3A241A]">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    value={form.mobile}
                    onChange={handleChange}
                    required
                    placeholder="Enter mobile number"
                    className="contact-input w-full rounded-xl px-4 py-3 text-sm"
                  />
                </div>

                <div className="text-left">
                  <label className="mb-1.5 block text-xs font-semibold text-[#3A241A]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    className="contact-input w-full rounded-xl px-4 py-3 text-sm"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="text-left">
                <label className="mb-1.5 block text-xs font-semibold text-[#3A241A]">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  required
                  placeholder="Write your message..."
                  className="contact-input w-full resize-none rounded-xl px-4 py-3 text-sm"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#A86B32] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#8C5626]"
              >
                <MessageCircle size={16} />
                Send via WhatsApp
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