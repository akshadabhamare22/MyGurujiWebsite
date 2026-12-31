import { useEffect, useState } from "react";
import { useLanguage } from "../LanguageContext";

const UPDATED = "30 December 2026";
const COMPANY = "My Guruji";
const EMAIL = "info@myguruji.com";
const terms = {
  title: "Terms & Conditions",
  mr: "अटी आणि शर्ती",
  intro: `These Terms apply to the ${COMPANY} website and mobile app, which connect families in Nashik with independent Gurujis for poojas and religious rituals. By using them, you agree to these Terms.`,
  sections: [
    ["Our role", ["We are a booking platform. Gurujis are independent service providers, not our employees. We review the documents they submit, but we do not guarantee the outcome of any pooja or ritual."]],
    ["Accounts and eligibility", ["You must be at least 18 years old to create an account or make a booking.", "You sign in with your mobile number and an OTP. Keep your OTP private, give accurate information, and tell us if someone else uses your account."]],
    ["Bookings and payments", ["A slot is held for 10 minutes while you pay. A booking is confirmed only after payment succeeds.", "At launch, a convenience fee (₹29 to ₹49) and an advance token (₹100 to ₹200) are payable online. The exact amounts are shown before you pay.", "The remaining Dakshina is paid directly to the Guruji after the pooja. The fee shown at confirmation does not change for that booking.", "Check whether your booking is with or without Samagri. Share the Start OTP only when the Guruji has arrived."]],
    ["Cancellation and refunds", ["If you cancel more than 24 hours before the pooja, your advance token is refunded in full.", "If you cancel within 24 hours, the advance token is given to the Guruji as compensation.", "If the Guruji cancels, you get a full refund of the amount paid online, and we will try to arrange another Guruji for you."]],
    ["Terms for Gurujis", ["Gurujis must provide genuine identity and qualification details, keep fees and availability up to date, and honour confirmed bookings.", "Listing is free during the launch offer. Paid subscription plans may be introduced later and will be shown to you before any charge."]],
    ["Acceptable use", ["Do not post false reviews, harass others, misuse chat or calls, bypass the platform to avoid fees, copy our content, or use the service unlawfully.", "We may suspend or remove accounts that break these Terms."]],
    ["Liability", ["To the extent the law allows, we are not liable for indirect losses or for the acts of users or Gurujis, and our total liability for a booking is limited to the amount you paid us for it. Nothing here limits your rights under consumer protection law."]],
    ["Law and changes", ["These Terms are governed by the laws of India, and courts in Nashik have jurisdiction, subject to any rights you have to approach a consumer commission.", "We may update these Terms. The date above shows the latest version."]],
    ["Complaints and contact", [`Write to our Grievance Officer at ${EMAIL}. We aim to acknowledge complaints within 48 hours and resolve them within one month.`]],
  ],
};

const toId = (heading) => heading.toLowerCase().replace(/[^a-z]+/g, "-");

const TermsAndConditions = () => {
  const { language } = useLanguage();
  const isMarathi = language === "mr";
  const marathiFont = isMarathi ? "font-['Mukta']" : "";
  const [active, setActive] = useState(toId(terms.sections[0][0]));

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${terms.title} | My Guruji`;

    // Highlight the section that is currently on screen
    const onScroll = () => {
      let current = toId(terms.sections[0][0]);
      terms.sections.forEach(([heading]) => {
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
      {terms.sections.map(([heading]) => (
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
          {isMarathi ? terms.mr : terms.title}
        </h1>
        <p className="!mx-auto !mb-0 !mt-2 max-w-[620px] text-center text-sm leading-6 text-[#E9DACB] sm:text-[15px]">
          {terms.intro}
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
          {terms.sections.map(([heading, points], index) => (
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

export default TermsAndConditions;