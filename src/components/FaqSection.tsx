import { useState } from 'react';
import { FAQS } from '../data/siteData';

interface FaqSectionProps {
  onOpenAllFaq: () => void;
}

export function FaqSection({ onOpenAllFaq }: FaqSectionProps) {
  const previewFaqs = FAQS.filter((item) => item.preview);
  const [openId, setOpenId] = useState<string | null>(previewFaqs[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="scroll-mt-20 bg-surface py-section-mobile lg:py-section-desktop"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-4 flex flex-col items-start gap-gutter-md">
          <span className="font-display text-label-md text-on-surface-variant tracking-wider uppercase">
            FAQ
          </span>
          <h2 className="font-headline text-headline-md text-primary text-balance">
            자주 묻는 질문
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            수업 방식이나 레벨 배정, 일정 변경에 대해 궁금한 점이 있다면 언제든 전화 또는 이메일로 편하게 문의해 주세요.
          </p>
          <button
            type="button"
            onClick={onOpenAllFaq}
            className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-surface text-primary border border-primary hover:bg-surface-container transition-colors duration-state-change cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span className="font-label text-label-lg">더 많은 질문</span>
          </button>
        </div>

        <div className="lg:col-span-8">
          <div className="flex flex-col gap-gutter-sm" role="region" aria-label="자주 묻는 질문 목록">
            {previewFaqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-lg bg-surface border border-outline-variant overflow-hidden"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="w-full flex items-center justify-between gap-gutter-md p-5 text-left cursor-pointer hover:bg-surface-container-low transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                    >
                      <span className="font-title text-title-md text-primary">{item.question}</span>
                      <svg
                        aria-hidden="true"
                        className={`w-5 h-5 text-primary shrink-0 transition-transform duration-disclosure ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                        />
                      </svg>
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="px-5 pb-5 pt-2 border-t border-outline-variant bg-surface"
                    >
                      <p className="font-body text-body-md text-on-surface-variant">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
