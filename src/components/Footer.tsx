import { CONTACT_INFO, NAV_ITEMS } from '../data/siteData';

interface FooterProps {
  onCopyText: (value: string, label: string) => void;
  onOpenCenters: () => void;
}

export function Footer({ onCopyText, onOpenCenters }: FooterProps) {
  return (
    <footer className="bg-primary text-on-primary pt-16 pb-24 lg:pb-12">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
          {/* 컬럼 1: 브랜드 */}
          <div className="flex flex-col gap-gutter-md">
            <span className="font-display text-title-lg text-on-primary">
              GLOBAL TALK ENGLISH
            </span>
            <p className="font-body text-body-md text-secondary text-balance">
              실전 회화 중심의 소그룹 수업과 전담 1:1 코칭으로 영어가 일상이 되는 경험을 만듭니다.
            </p>
          </div>

          {/* 컬럼 2: 메뉴 */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-primary">사이트맵</h3>
            <ul className="flex flex-col gap-gutter-xs text-body-md text-secondary">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={
                      item.href === '#top'
                        ? (event) => {
                            event.preventDefault();
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }
                        : undefined
                    }
                    className="hover:text-on-primary transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 컬럼 3: 연락처 */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-primary">상담 및 문의</h3>
            <ul className="flex flex-col gap-gutter-xs text-body-md text-secondary">
              <li className="tabular-nums">
                <button
                  type="button"
                  onClick={() => onCopyText(CONTACT_INFO.phone, '대표전화 번호')}
                  className="text-left hover:text-on-primary transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
                >
                  대표전화: {CONTACT_INFO.phone}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onCopyText(CONTACT_INFO.email, '이메일 주소')}
                  className="text-left hover:text-on-primary transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
                >
                  이메일: {CONTACT_INFO.email}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCenters}
                  className="text-left hover:text-on-primary transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
                >
                  센터 위치: {CONTACT_INFO.address}
                </button>
              </li>
            </ul>
          </div>

          {/* 컬럼 4: 운영시간 */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-primary">운영 시간</h3>
            <ul className="flex flex-col gap-gutter-xs text-body-md text-secondary tabular-nums">
              <li>평일: {CONTACT_INFO.weekdayHours}</li>
              <li>토요일: {CONTACT_INFO.saturdayHours}</li>
              <li>{CONTACT_INFO.closedNotice}</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-on-primary/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md text-label-sm text-secondary">
          <p className="font-label text-label-sm">
            ※ 본 페이지는 포트폴리오용 가상 브랜드(GLOBAL TALK ENGLISH)이며, 모든 수치·후기·센터 정보는 예시입니다.
          </p>
          <p className="font-display text-label-sm">
            © 2026 GLOBAL TALK ENGLISH. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
