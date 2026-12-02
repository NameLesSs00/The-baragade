"use client";

import { useLocale, useTranslations } from "next-intl";

import { useQuestionsQuery, type Question } from "@/src/features/faq/api/get-questions";

function FaqSkeleton() {
  return (
    <div className="flex flex-col">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className={`h-[60px] animate-pulse border-b border-[#e2e9e7] ${i === 0 ? 'pt-0' : 'py-[19px]'}`}
        >
          <div className="h-5 w-3/4 rounded bg-gray-200" />
        </div>
      ))}
    </div>
  );
}

export function FaqSection() {
  const locale = useLocale();
  const t = useTranslations("FAQ");
  const { data: questions, isLoading } = useQuestionsQuery({ pageSize: 6 });

  const defaultQuestions: Question[] = [
    { id: 1, text: t("defaults.q1"), answer: t("defaults.a1") },
    { id: 2, text: t("defaults.q2"), answer: t("defaults.a2") },
    { id: 3, text: t("defaults.q3"), answer: t("defaults.a3") },
    { id: 4, text: t("defaults.q4"), answer: t("defaults.a4") },
    { id: 5, text: t("defaults.q5"), answer: t("defaults.a5") },
    { id: 6, text: t("defaults.q6"), answer: t("defaults.a6") },
  ];

  // Use API questions if available; otherwise fallback to localized default questions
  const activeQuestions: Question[] =
    questions && questions.length > 0 ? questions : defaultQuestions;

  return (
    <section id="faq" className="section py-16 sm:py-20 lg:py-[94px] bg-white">
      <div className="mx-auto w-full max-w-[1320px] px-[18px] sm:px-[30px] lg:px-10">
        <div className="faqwrap grid grid-cols-1 gap-[35px] lg:grid-cols-[0.85fr_1.4fr] lg:gap-[85px]">
          
          {/* Left Column: Intro */}
          <div>
            <div className="eyebrow mb-[15px] flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.19em] text-[#075c61]">
              <span className="h-0.5 w-6 bg-[#efa153]" />
              <span>{t("eyebrow")}</span>
            </div>
            
            <h2 className="font-heading text-[clamp(32px,3.3vw,48px)] font-extrabold leading-[1.16] tracking-[-0.045em] text-[#142f33]">
              Before you
              <br />
              set off.
            </h2>
            
            <p className="sub mt-[15px] max-w-[620px] text-[17px] leading-[1.6] text-[#5a6e70]">
              {t("subtitle")}
            </p>
            
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-3 rounded-[9px] border border-[#bccdcb] bg-transparent px-[22px] py-[14px] min-h-[48px] text-[14px] font-bold text-[#075c61] transition-all hover:bg-[#edf6f4] active:scale-95"
            >
              <span>{t("ctaButton")}</span>
              <span className="text-xl leading-none" aria-hidden="true">→</span>
            </a>
          </div>

          {/* Right Column: FAQ Items */}
          <div className="faqitems flex flex-col">
            {isLoading && !questions ? (
              <FaqSkeleton />
            ) : (
              activeQuestions.map((item, index) => (
                <details
                  key={item.id}
                  className={`group border-b border-[#e2e9e7] py-[19px] ${index === 0 ? 'pt-0' : ''}`}
                  open={index === 0}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-[15px] text-[17px] font-bold text-[#142f33] [&::-webkit-details-marker]:hidden">
                    <span>{item.text}</span>
                    <span className="toggle-icon text-2xl font-normal text-[#075c61] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pt-[10px] text-[15px] leading-relaxed text-[#5a6e70] pr-8">
                    {item.answer}
                  </p>
                </details>
              ))
            )}
          </div>
          
        </div>
      </div>
    </section>
  );
}
