import { CONTACT_INFO } from '../data/siteData';

interface ClosingCtaSectionProps {
  onOpenPhone: () => void;
  onOpenConsult: () => void;
}

export function ClosingCtaSection({ onOpenPhone, onOpenConsult }: ClosingCtaSectionProps) {
  return (
    <section
      id="contact-cta"
      className="scroll-mt-20 bg-gradient-to-r from-accent to-accent-hover text-on-accent py-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 text-center flex flex-col items-center gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <h2 className="font-headline text-headline-md text-primary text-balance">
            지금, 영어가 입에서 나오는 경험을 시작하세요
          </h2>
          <p className="font-body text-body-lg text-primary text-pretty">
            복잡한 회원가입이나 입력 폼 없이, 전화 한 통 또는 이메일로 바로 맞춤 코스 상담을 받으실 수 있습니다.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-gutter-md w-full sm:w-auto">
          <button
            type="button"
            onClick={onOpenPhone}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-8 py-3.5 rounded-full bg-primary text-on-primary hover:opacity-90 transition-opacity duration-state-change shadow-sm cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <svg
              aria-hidden="true"
              className="w-4 h-4 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
              />
            </svg>
            <span className="font-label text-label-lg tabular-nums">
              전화 상담 ({CONTACT_INFO.phone})
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenConsult}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-8 py-3.5 rounded-full bg-surface text-primary hover:bg-surface-container transition-colors duration-state-change shadow-sm cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <svg
              aria-hidden="true"
              className="w-4 h-4 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
              />
            </svg>
            <span className="font-label text-label-lg">이메일 상담 신청</span>
          </button>
        </div>
      </div>
    </section>
  );
}
