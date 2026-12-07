import { HERO_IMAGE } from '../data/siteData';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  onOpenConsult: () => void;
}

export function HeroSection({ onOpenConsult }: HeroSectionProps) {
  return (
    <section className="bg-surface py-section-mobile lg:py-section-desktop">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
        {/* 좌측 텍스트 (모바일에서는 하단) */}
        <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col items-start gap-gutter-lg">
          <a
            href="#reviews"
            role="status"
            className="inline-flex items-center gap-gutter-sm px-4 py-1.5 rounded-full bg-surface-container text-on-secondary hover:opacity-90 transition-opacity duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <svg aria-hidden="true" className="w-4 h-4 text-primary shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="font-label text-label-md tabular-nums">
              매우 만족 4.9 / 5.0 · 수강 후기 127개 기준
            </span>
          </a>

          <div className="flex flex-col gap-gutter-md">
            <p className="font-display text-label-lg tracking-wider text-on-surface-variant uppercase">
              SPEAK WITH CONFIDENCE
            </p>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary text-balance">
              영어가 입에서
              <br className="hidden sm:inline" /> 자연스럽게 나오는 순간
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              외우는 영어가 아닌, 매일 말로 써보는 실전 훈련. 소그룹 원어민 회화와 전담 1:1 코칭으로 첫 달부터 달라지는 발화량을 경험하세요.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md pt-2">
            <button
              type="button"
              onClick={onOpenConsult}
              className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors duration-state-change shadow-sm cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span className="font-label text-label-lg">무료 상담 신청</span>
            </button>

            <a
              href="#courses"
              className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-surface text-primary border border-primary hover:bg-surface-container transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span className="font-label text-label-lg">코스 보기</span>
            </a>
          </div>
        </div>

        {/* 우측 큰 인물 컷 + 말풍선 카드 */}
        <div className="lg:col-span-6 order-1 lg:order-2 relative sm:mb-6 lg:mb-0">
          <div className="rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant shadow-md">
            <SmartImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              fallbackVariant="hero"
              fallbackLabel="GLOBAL TALK ENGLISH"
              fallbackSubLabel="소그룹 실전 회화 라운지"
              className="w-full h-auto aspect-[4/3] object-cover"
            />
          </div>
          {/* 말풍선 SVG 카드 */}
          <div className="hidden sm:flex items-center gap-gutter-md bg-surface border border-outline-variant rounded-lg p-4 shadow-md max-w-xs absolute -bottom-6 sm:left-4 lg:-left-4">
            <span className="w-10 h-10 rounded-full bg-surface-container text-primary inline-flex items-center justify-center shrink-0">
              <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
                />
              </svg>
            </span>
            <div className="flex flex-col">
              <span className="font-display text-label-md text-primary font-semibold">
                &ldquo;I finally enjoy speaking!&rdquo;
              </span>
              <span className="font-label text-label-sm text-on-surface-variant">
                50분 100% 영어 몰입 수업
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
