import { useState } from 'react';
import { RATING_BREAKDOWN, REVIEWS, type ReviewCategory } from '../data/siteData';
import { ModalFrame } from './ModalFrame';
import { SmartImage } from './SmartImage';

interface ReviewsModalProps {
  open: boolean;
  onClose: () => void;
  onOpenConsult: () => void;
}

const FILTER_TABS: { key: ReviewCategory; label: string }[] = [
  { key: 'all', label: '전체' },
  { key: 'basic', label: 'BASIC' },
  { key: 'standard', label: 'Standard' },
  { key: 'premium', label: 'PREMIUM' },
];

export function ReviewsModal({ open, onClose, onOpenConsult }: ReviewsModalProps) {
  const [filter, setFilter] = useState<ReviewCategory>('all');

  const filtered =
    filter === 'all' ? REVIEWS : REVIEWS.filter((review) => review.course === filter);

  return (
    <ModalFrame
      open={open}
      onClose={onClose}
      eyebrow="REAL STORIES"
      title="수강생 리얼 후기 전체 보기"
      maxWidthClass="max-w-4xl"
    >
      <div className="flex flex-col gap-6">
        {/* 평점 요약 */}
        <div className="rounded-lg bg-surface-container-low border border-outline-variant p-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4 flex flex-col items-center md:items-start gap-1 text-center md:text-left">
            <span className="font-display text-display-lg-mobile sm:text-display-lg text-primary tabular-nums">
              4.9
              <span className="text-title-lg text-on-surface-variant font-normal"> / 5.0</span>
            </span>
            <span className="font-label text-label-md text-primary">
              매우 만족 · 수강 후기 127개 기준 (예시)
            </span>
            <span className="font-body text-label-sm text-on-surface-variant">
              재등록률 97.2% · 2025–2026 설문 집계
            </span>
          </div>

          <div className="md:col-span-8 flex flex-col gap-1.5">
            {RATING_BREAKDOWN.map((row) => (
              <div key={row.stars} className="flex items-center gap-3 text-label-sm tabular-nums">
                <span className="w-8 text-right text-primary font-semibold">{row.stars}점</span>
                <div className="flex-1 h-2 rounded-full bg-outline-variant overflow-hidden">
                  <div
                    className={`h-full bg-primary rounded-full ${
                      row.percent >= 90
                        ? 'w-[91%]'
                        : row.percent >= 7
                          ? 'w-[7%]'
                          : row.percent >= 2
                            ? 'w-[2%]'
                            : 'w-0'
                    }`}
                  />
                </div>
                <span className="w-10 text-right text-on-surface-variant">{row.count}건</span>
              </div>
            ))}
          </div>
        </div>

        {/* 코스 필터 */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-container-low border border-outline-variant">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`px-4 py-1.5 rounded-full font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                  filter === tab.key
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
            대표 후기 {filtered.length}건 표시
          </span>
        </div>

        {/* 후기 카드 목록 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((review) => (
            <article
              key={review.id}
              className="rounded-lg bg-surface border border-outline-variant p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 text-label-sm text-on-surface-variant">
                  <span>
                    {review.courseLabel} · {review.goalTag}
                  </span>
                  <span className="font-display text-primary font-semibold tabular-nums">
                    {review.beforeLevel} → {review.afterLevel}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-primary text-balance">
                  {review.headline}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {review.body}
                </p>
              </div>
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-outline-variant">
                <div className="flex items-center gap-3">
                  <SmartImage
                    src={review.avatar}
                    alt={
                      review.avatar
                        ? `${review.author} 수강생(${review.role}) 프로필 사진`
                        : `${review.author} 수강생(${review.role}) 프로필 이니셜`
                    }
                    fallbackVariant="avatar"
                    avatarTone={review.avatarTone}
                    fallbackLabel={review.author}
                    className="w-10 h-10 rounded-full object-cover object-top border border-outline-variant shrink-0"
                  />
                  <div className="flex flex-col">
                    <span className="font-title text-label-lg text-primary">{review.author}</span>
                    <span className="font-label text-label-sm text-on-surface-variant">
                      {review.role} · {review.duration}
                    </span>
                  </div>
                </div>
                <span className="font-display text-label-md text-primary tabular-nums">
                  ★ {review.rating.toFixed(1)}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="pt-4 border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-label-sm text-on-surface-variant">
            내 레벨에서 몇 개월 만에 목표에 도달할 수 있을지 무료 진단으로 확인해 보세요.
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenConsult();
            }}
            className="px-6 py-2.5 rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors font-label text-label-lg cursor-pointer whitespace-nowrap shrink-0"
          >
            무료 상담 안내 보기
          </button>
        </div>
      </div>
    </ModalFrame>
  );
}
