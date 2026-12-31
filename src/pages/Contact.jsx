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

    const text = `Name: ${form.name}\nMobile: ${form.mobile}\nEmail: ${form.email}\nMessage: ${form.message}`;
    window.open(
      `https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(text)}`,
      "_blank"
    );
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