import { useEffect, useState } from 'react';
import { CENTERS, CONTACT_INFO, COURSES, type CourseKey } from '../data/siteData';
import { ModalFrame } from './ModalFrame';

export type ContactFocus = 'all' | 'phone' | 'email';

interface ContactModalProps {
  open: boolean;
  initialFocus?: ContactFocus;
  initialCourse?: CourseKey | 'general';
  initialCenterId?: string;
  initialNote?: string;
  onClose: () => void;
  onCopyText: (value: string, label: string) => void;
}

export function ContactModal({
  open,
  initialFocus = 'all',
  initialCourse = 'general',
  initialCenterId,
  initialNote = '',
  onClose,
  onCopyText,
}: ContactModalProps) {
  const [selectedCourse, setSelectedCourse] = useState<CourseKey | 'general'>(initialCourse);

  useEffect(() => {
    if (open) {
      setSelectedCourse(initialCourse);
    }
  }, [open, initialCourse]);

  const courseInfo =
    selectedCourse === 'general'
      ? null
      : COURSES.find((item) => item.id === selectedCourse) ?? null;

  const centerInfo = initialCenterId
    ? CENTERS.find((item) => item.id === initialCenterId) ?? null
    : null;

  const phoneNumber = centerInfo ? centerInfo.phone : CONTACT_INFO.phone;
  const phoneHref = `tel:${phoneNumber}`;

  const emailSubject = courseInfo
    ? courseInfo.mailtoSubject
    : centerInfo
      ? `[GLOBAL TALK] ${centerInfo.name} 무료 상담 문의`
      : '[GLOBAL TALK] 무료 상담 신청';

  const emailBodyLines = [
    '안녕하세요, GLOBAL TALK ENGLISH 무료 레벨 진단 및 코스 상담 문의드립니다.',
    '',
    `• 관심 코스: ${courseInfo ? `${courseInfo.tier} - ${courseInfo.title}` : '레벨 진단 후 맞춤 안내 희망'}`,
    `• 희망 지점/방식: ${centerInfo ? centerInfo.name : '온라인 또는 수도권 센터 (협의)'}`,
    ...(initialNote ? [`• 참고 메모: ${initialNote}`] : []),
    '• 연락 가능 시간: (예: 평일 오후 6시 이후)',
    '• 회신 연락처: ',
  ];
  const emailBody = emailBodyLines.join('\n');

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  const modalTitle =
    initialFocus === 'phone'
      ? '전화 상담 안내'
      : courseInfo
        ? `${courseInfo.title} 상담 안내`
        : centerInfo
          ? `${centerInfo.name} 상담 안내`
          : '무료 상담 안내';

  const modalEyebrow =
    initialFocus === 'phone' ? 'PHONE CONSULTATION' : 'DIRECT CONSULTATION';

  return (
    <ModalFrame
      open={open}
      onClose={onClose}
      eyebrow={modalEyebrow}
      title={modalTitle}
      maxWidthClass="max-w-xl"
    >
      <div className="flex flex-col gap-5">
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          복잡한 회원가입이나 입력 폼 없이, 전화 한 통 또는 이메일로 바로 무료 1:1 레벨 진단과 맞춤 코스 안내를 받으실 수 있습니다.
        </p>

        {/* 코스 선택 안내 탭 (예약/DB 없음, 안내 문구 및 커리큘럼 요약 전환) */}
        {initialFocus !== 'phone' && (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="관심 코스 선택">
              {(
                [
                  { key: 'general', label: '전체 안내' },
                  { key: 'basic', label: 'BASIC' },
                  { key: 'standard', label: 'Standard' },
                  { key: 'premium', label: 'PREMIUM' },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSelectedCourse(item.key)}
                  className={`px-3.5 py-1.5 rounded-full font-label text-label-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    selectedCourse === item.key
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-primary border border-outline-variant'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {courseInfo && (
              <div className="rounded-lg bg-surface-container-low border border-outline-variant p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-title text-title-md text-primary">{courseInfo.title}</span>
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {courseInfo.weeklyHours} · 권장 {courseInfo.recommendedDuration}
                  </span>
                </div>
                <p className="font-body text-label-md text-on-surface-variant">
                  {courseInfo.targetAudience}
                </p>
                <p className="font-label text-label-sm text-primary">
                  주요 주제: {courseInfo.sampleTopics.join(' · ')}
                </p>
              </div>
            )}
          </div>
        )}

        {/* 센터 컨텍스트 */}
        {centerInfo && (
          <div className="rounded-lg bg-surface-container border border-primary/15 p-4 flex flex-col gap-1">
            <span className="font-title text-title-md text-primary">{centerInfo.name}</span>
            <span className="font-label text-label-md text-on-secondary">
              {centerInfo.subway} · {centerInfo.address}
            </span>
            <span className="font-body text-label-sm text-on-secondary tabular-nums">
              평일 {centerInfo.weekdayHours} · 토요일 {centerInfo.saturdayHours}
            </span>
          </div>
        )}

        {/* 셀프 레벨 체크 결과 요약 */}
        {initialNote && (
          <div className="rounded-lg bg-surface-container border border-primary/15 px-4 py-3 text-label-md text-primary">
            {initialNote}
          </div>
        )}

        {/* 채널 1: 전화 상담 */}
        <div
          className={`rounded-lg p-5 flex flex-col gap-4 border ${
            initialFocus === 'phone'
              ? 'bg-surface-container-low border-primary'
              : 'bg-surface border-outline-variant'
          }`}
        >
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-sm text-on-surface-variant">
                {centerInfo ? `${centerInfo.name} 직통` : '통합 상담실 대표전화'}
              </span>
              <a
                href={phoneHref}
                className="font-display text-headline-md text-primary tabular-nums hover:opacity-80 transition-opacity"
              >
                {phoneNumber}
              </a>
            </div>
            <div className="text-label-sm text-on-surface-variant tabular-nums sm:text-right">
              <div>평일 {centerInfo ? centerInfo.weekdayHours : CONTACT_INFO.weekdayHours}</div>
              <div>토요일 {centerInfo ? centerInfo.saturdayHours : CONTACT_INFO.saturdayHours}</div>
              <div>{CONTACT_INFO.closedNotice}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={phoneHref}
              className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-label text-label-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                initialFocus === 'phone'
                  ? 'bg-accent text-on-accent hover:bg-accent-hover shadow-sm'
                  : 'bg-primary text-on-primary hover:opacity-90'
              }`}
            >
              <svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                />
              </svg>
              <span>바로 전화 걸기</span>
            </a>
            <button
              type="button"
              onClick={() => onCopyText(phoneNumber, '전화번호')}
              className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-surface text-primary border border-primary hover:bg-surface-container transition-colors font-label text-label-lg cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              전화번호 복사
            </button>
          </div>
        </div>

        {/* 채널 2: 이메일 상담 */}
        <div
          className={`rounded-lg p-5 flex flex-col gap-4 border ${
            initialFocus === 'email'
              ? 'bg-surface-container-low border-primary'
              : 'bg-surface border-outline-variant'
          }`}
        >
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-sm text-on-surface-variant">
              이메일 문의 (제목·양식 자동 입력)
            </span>
            <span className="font-display text-title-lg text-primary break-all">
              {CONTACT_INFO.email}
            </span>
          </div>

          <pre className="font-body text-label-sm text-on-surface-variant bg-surface-container-low border border-outline-variant rounded-md p-3.5 whitespace-pre-wrap leading-relaxed">
            {`제목: ${emailSubject}\n\n${emailBody}`}
          </pre>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <a
              href={mailtoHref}
              className={`sm:col-span-1 inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full font-label text-label-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                initialFocus !== 'phone'
                  ? 'bg-accent text-on-accent hover:bg-accent-hover shadow-sm'
                  : 'bg-primary text-on-primary hover:opacity-90'
              }`}
            >
              <svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              </svg>
              <span>메일 앱 열기</span>
            </a>
            <button
              type="button"
              onClick={() => onCopyText(CONTACT_INFO.email, '이메일 주소')}
              className="inline-flex items-center justify-center px-4 py-3 rounded-full bg-surface text-primary border border-primary hover:bg-surface-container transition-colors font-label text-label-md cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              이메일 복사
            </button>
            <button
              type="button"
              onClick={() => onCopyText(`제목: ${emailSubject}\n\n${emailBody}`, '문의 문구')}
              className="inline-flex items-center justify-center px-4 py-3 rounded-full bg-surface text-primary border border-outline hover:bg-surface-container-low transition-colors font-label text-label-md cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              문의 문구 복사
            </button>
          </div>
        </div>

        <p className="font-label text-label-sm text-on-surface-variant">
          ※ 포트폴리오용 가상 브랜드 예시 연락처입니다.
        </p>
      </div>
    </ModalFrame>
  );
}
