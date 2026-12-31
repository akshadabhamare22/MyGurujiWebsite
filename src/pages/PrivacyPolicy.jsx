import { useEffect, useState } from "react";
import { useLanguage } from "../LanguageContext";

const UPDATED = "30 December 2026";
const COMPANY = "My Guruji";
const EMAIL = "info@myguruji.com";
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

const toId = (heading) => heading.toLowerCase().replace(/[^a-z]+/g, "-");

const PrivacyPolicy = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr";
  const marathiFont = isMarathi ? "font-['Mukta']" : "";
  const [active, setActive] = useState(toId(privacy.sections[0][0]));

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${privacy.title} | My Guruji`;

    // Highlight the section that is currently on screen
    const onScroll = () => {
      let current = toId(privacy.sections[0][0]);
      privacy.sections.forEach(([heading]) => {
        const el = document.getElementById(toId(heading));
        if (el && el.getBoundingClientRect().top <= 160) current = toId(heading);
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
      {privacy.sections.map(([heading]) => (
        <li key={heading}>
          <button
            type="button"
            onClick={() => goTo(toId(heading))}
            className={`w-full border-l-2 py-1.5 pl-3 text-left text-[13px] leading-5 transition-colors ${
              active === toId(heading)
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
          {privacy.intro}
        </p>
        <p className="!mb-0 !mt-1 text-center text-xs text-[#C9B29E]">Last updated: {UPDATED}</p>
        {isMarathi && (
          <p className="mt-2 font-['Mukta'] text-sm text-[#F5D9A8]">
            हा दस्तऐवज सध्या फक्त इंग्रजीत उपलब्ध आहे.
          </p>
        )}
      </header>

      <div className="mx-auto grid max-w-[1100px] gap-8 px-5 py-10 lg:grid-cols-[240px_1fr] lg:gap-14 lg:py-14">
        <aside>
          <details className="rounded-xl border border-[#EADBC8] bg-white p-4 lg:hidden">
            <summary className="cursor-pointer text-sm font-bold text-[#3A2015]">
              On this page
            </summary>
            <div className="mt-3">{contents}</div>
          </details>
          <div className="sticky top-[113px] hidden lg:block">{contents}</div>
        </aside>

        <article className="min-w-0">
          {privacy.sections.map(([heading, points], index) => (
            <section
              key={heading}
              id={toId(heading)}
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