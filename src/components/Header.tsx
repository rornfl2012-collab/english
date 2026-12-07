import { useEffect, useState } from 'react';
import { CONTACT_INFO, NAV_ITEMS } from '../data/siteData';

interface HeaderProps {
  activeSection: string;
  onOpenConsult: () => void;
  onOpenPhone: () => void;
}

export function Header({ activeSection, onOpenConsult, onOpenPhone }: HeaderProps) {
  const [showPromo, setShowPromo] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const scrollToTarget = (href: string, closeMenu = false) => {
    if (closeMenu) {
      document.body.style.overflow = '';
      setMobileMenuOpen(false);
    }

    const runScroll = () => {
      if (href === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const targetId = href.replace(/^#/, '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (closeMenu) {
      window.requestAnimationFrame(runScroll);
    } else {
      runScroll();
    }
  };

  return (
    <>
      {/* 최상단 프로모션 띠 */}
      {showPromo && (
        <div id="promo-banner" className="bg-primary text-on-primary border-b border-on-primary/10">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-2.5 flex items-start sm:items-center justify-between gap-gutter-sm sm:gap-gutter-md">
            <div className="flex items-center gap-x-gutter-sm gap-y-1 flex-wrap min-w-0">
              <span className="font-display text-label-sm px-2 py-0.5 rounded-full bg-accent text-on-accent whitespace-nowrap shrink-0">
                NEW YEAR
              </span>
              <p className="font-label text-label-md text-on-primary">
                2026 신년 맞이 무료 1:1 레벨 진단 및 첫 달 수강 혜택 안내
              </p>
              <a
                href="#courses"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToTarget('#courses');
                }}
                className="font-label text-label-md underline underline-offset-4 text-secondary hover:text-on-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                코스 보기
              </a>
            </div>
            <button
              id="promo-close"
              type="button"
              onClick={() => setShowPromo(false)}
              aria-label="프로모션 배너 닫기"
              className="w-8 h-8 inline-flex items-center justify-center rounded-full text-on-primary/80 hover:text-on-primary hover:bg-on-primary/10 transition-colors duration-state-change shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary -mr-1"
            >
              <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* 공통 헤더 (PC & 모바일) */}
      <header
        id="site-header"
        className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant transition-colors duration-state-change"
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-16 lg:h-20 flex items-center justify-between gap-4 xl:gap-gutter-lg">
          {/* 좌측 로고 */}
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              scrollToTarget('#top');
            }}
            className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
          >
            <span className="w-9 h-9 rounded-md bg-primary text-on-primary inline-flex items-center justify-center shrink-0">
              <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
                />
              </svg>
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-title-md tracking-tight text-primary whitespace-nowrap">
                GLOBAL TALK
              </span>
              <span className="font-display text-label-sm text-on-surface-variant tracking-widest whitespace-nowrap">
                ENGLISH
              </span>
            </div>
          </a>

          {/* 중앙 6개 메뉴 (드롭다운 없음) */}
          <nav aria-label="주 메뉴" className="hidden lg:flex items-center gap-5 xl:gap-gutter-xl">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToTarget(item.href);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-display text-label-lg whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm ${
                    isActive
                      ? 'text-primary border-accent'
                      : 'text-on-surface-variant border-transparent hover:text-primary'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* 우측 액션 (PC) */}
          <div className="hidden lg:flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={onOpenPhone}
              className="inline-flex items-center justify-center gap-gutter-sm px-4 xl:px-5 py-3 rounded-full bg-surface text-primary border border-primary hover:bg-surface-container transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                />
              </svg>
              <span className="font-label text-label-lg tabular-nums">{CONTACT_INFO.phone}</span>
            </button>

            <button
              type="button"
              onClick={onOpenConsult}
              className="inline-flex items-center justify-center gap-gutter-sm px-5 xl:px-6 py-3 rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors duration-state-change shadow-sm cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span className="font-label text-label-lg">무료 상담</span>
            </button>
          </div>

          {/* 모바일 우측 아이콘 */}
          <div className="flex lg:hidden items-center gap-gutter-sm">
            <button
              type="button"
              onClick={onOpenPhone}
              aria-label="전화 상담 연결"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-primary text-primary hover:bg-surface-container transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                />
              </svg>
            </button>
            <button
              id="mobile-menu-open"
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="전체 메뉴 열기"
              aria-expanded={mobileMenuOpen}
              className="inline-flex items-center justify-center w-11 h-11 rounded-md text-primary hover:bg-surface-container transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <svg aria-hidden="true" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* 모바일 풀스크린 오버레이 메뉴 */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-overlay"
          className="fixed inset-0 z-50 bg-primary text-on-primary flex flex-col justify-between p-6"
          role="dialog"
          aria-modal="true"
          aria-label="모바일 내비게이션"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-title-lg font-bold">GLOBAL TALK ENGLISH</span>
            <button
              id="mobile-menu-close"
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="메뉴 닫기"
              className="w-11 h-11 inline-flex items-center justify-center rounded-full hover:bg-on-primary/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <svg aria-hidden="true" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-col gap-gutter-lg my-auto" aria-label="모바일 주 메뉴">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToTarget(item.href, true);
                  }}
                  className={`font-display text-headline-md transition-colors ${
                    isActive ? 'text-accent' : 'text-on-primary hover:text-secondary'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="grid grid-cols-2 gap-gutter-md pt-6 border-t border-on-primary/15">
            <button
              type="button"
              onClick={() => {
                document.body.style.overflow = '';
                setMobileMenuOpen(false);
                onOpenPhone();
              }}
              className="inline-flex items-center justify-center py-3 rounded-full border border-on-primary text-on-primary hover:bg-on-primary/10 transition-colors font-label text-label-lg cursor-pointer"
            >
              전화 상담
            </button>
            <button
              type="button"
              onClick={() => {
                document.body.style.overflow = '';
                setMobileMenuOpen(false);
                onOpenConsult();
              }}
              className="inline-flex items-center justify-center py-3 rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors font-label text-label-lg cursor-pointer"
            >
              이메일 문의
            </button>
          </div>
        </div>
      )}
    </>
  );
}
