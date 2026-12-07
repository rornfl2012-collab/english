import { useMemo, useState } from 'react';
import { FAQS, type FaqCategory } from '../data/siteData';
import { ModalFrame } from './ModalFrame';

interface FaqModalProps {
  open: boolean;
  onClose: () => void;
  onOpenConsult: () => void;
}

const CATEGORIES: { key: FaqCategory; label: string }[] = [
  { key: 'all', label: '전체' },
  { key: 'level', label: '레벨·수업' },
  { key: 'schedule', label: '예약·일정' },
  { key: 'hybrid', label: '온·오프라인' },
  { key: 'tuition', label: '수강료·등록' },
];

export function FaqModal({ open, onClose, onOpenConsult }: FaqModalProps) {
  const [category, setCategory] = useState<FaqCategory>('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((item) => {
      const matchCategory = category === 'all' || item.category === category;
      const matchQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [category, query]);

  return (
    <ModalFrame
      open={open}
      onClose={onClose}
      eyebrow="FAQ ARCHIVE"
      title="자주 묻는 질문 전체"
      maxWidthClass="max-w-3xl"
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-3">
          <div className="relative">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="궁금한 키워드를 검색해 보세요 (예: 변경, 원어민, 수강료)"
              aria-label="질문 검색"
              className="w-full rounded-full border border-outline pl-11 pr-4 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
            <svg
              aria-hidden="true"
              className="w-4 h-4 text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setCategory(tab.key)}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                  category === tab.key
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-low text-on-surface-variant hover:text-primary border border-outline-variant'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-lg bg-surface-container-low border border-outline-variant p-8 text-center flex flex-col items-center gap-3">
            <p className="font-body text-body-md text-on-surface-variant">
              검색어와 일치하는 질문이 없습니다.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
              className="text-label-md text-primary underline underline-offset-4 cursor-pointer"
            >
              전체 질문 보기
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {filtered.map((item) => {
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
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left hover:bg-surface-container-low transition-colors cursor-pointer"
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="font-label text-label-sm text-on-surface-variant">
                          {item.categoryLabel}
                        </span>
                        <span className="font-title text-title-md text-primary">
                          {item.question}
                        </span>
                      </div>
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
                    <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-outline-variant bg-surface">
                      <p className="font-body text-body-md text-on-surface-variant">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="pt-4 border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-label-sm text-on-surface-variant">
            원하는 답변을 찾지 못하셨나요? 전담 매니저가 직접 안내해 드립니다.
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenConsult();
            }}
            className="px-6 py-2.5 rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors font-label text-label-lg cursor-pointer whitespace-nowrap shrink-0"
          >
            전화·이메일 상담 안내
          </button>
        </div>
      </div>
    </ModalFrame>
  );
}
