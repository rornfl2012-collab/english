interface FloatingCtaProps {
  onOpenPhone: () => void;
  onOpenConsult: () => void;
}

export function FloatingCta({ onOpenPhone, onOpenConsult }: FloatingCtaProps) {
  return (
    <>
      {/* 플로팅 CTA: PC 우하단 원형 전화 버튼 */}
      <button
        type="button"
        onClick={onOpenPhone}
        aria-label="전화 상담 연결"
        className="hidden lg:inline-flex fixed bottom-8 right-8 z-40 items-center justify-center w-14 h-14 rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors duration-state-change shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <svg
          aria-hidden="true"
          className="w-6 h-6"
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
      </button>

      {/* 플로팅 CTA: 모바일 하단 고정 바 */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-surface border-t border-outline-variant grid grid-cols-2 pb-[env(safe-area-inset-bottom)]">
        <button
          type="button"
          onClick={onOpenPhone}
          className="py-3.5 inline-flex items-center justify-center gap-gutter-xs text-primary font-label text-label-lg border-r border-outline-variant hover:bg-surface-container-low transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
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
          <span>전화 상담</span>
        </button>
        <button
          type="button"
          onClick={onOpenConsult}
          className="py-3.5 inline-flex items-center justify-center gap-gutter-xs bg-accent text-on-accent hover:bg-accent-hover transition-colors font-label text-label-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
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
          <span>무료 상담 신청</span>
        </button>
      </div>
    </>
  );
}
