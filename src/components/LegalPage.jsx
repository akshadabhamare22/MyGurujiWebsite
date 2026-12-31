import { useEffect } from "react";
import { useLanguage } from "../LanguageContext";

const LegalPage = ({ title, mr, intro, updated, sections, children }) => {
  const { language } = useLanguage();
  const isMarathi = language === "mr";

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | My Guruji`;
    return () => {
      document.title = previousTitle;
    };
  }, [title]);

  return (
    <main className="bg-[#FFF8ED] text-left">
      <header className="bg-[#3A241A] px-5 py-6 text-center">
        <h1
          className={`!m-0 !text-3xl !font-extrabold !leading-snug !text-[#F5D9A8] sm:!text-4xl ${
            isMarathi ? "font-['Mukta']" : ""
          }`}
        >
          {isMarathi ? mr : title}
        </h1>
        <p className="!mx-auto !mt-2 max-w-[620px] text-center text-sm leading-6 text-[#E9DACB]">
          {intro}
        </p>
        <p className="!mt-1 text-center text-xs text-[#C9B29E]">Last updated: {updated}</p>
        {isMarathi && (
          <p className="mt-2 font-['Mukta'] text-sm text-[#F5D9A8]">
            हा दस्तऐवज सध्या फक्त इंग्रजीत उपलब्ध आहे.
          </p>
        )}
      </header>

      <article className="mx-auto max-w-[820px] px-5 py-10">
        {sections.map(([heading, points], index) => (
          <section key={heading} className="border-b border-[#EADBC8] py-7 first:pt-0 last:border-b-0">
            <h2 className="!m-0 !mb-4 flex items-center gap-3 !text-xl !font-bold !text-[#3A2015]">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4B477] bg-[#FFF4E5] text-[13px] text-[#A05D22]">
                {index + 1}
              </span>
              {heading}
            </h2>
            <ul className="list-disc space-y-3 pl-5 marker:text-[#D4B477] sm:pl-16">
              {points.map((point) => (
                <li key={point} className="text-[15px] leading-7 text-[#5E4838]">
                  {point}
                </li>
              ))}
            </ul>
          </section>
        ))}
        {children}
      </article>
    </main>
  );
};

export default LegalPage;