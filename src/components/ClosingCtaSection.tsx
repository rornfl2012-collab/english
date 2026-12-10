import { useEffect, useRef, useState, type FormEvent, type RefObject } from 'react';
import {
  CONSULT_COURSE_OPTIONS,
  CONSULT_LEVEL_OPTIONS,
  CONTACT_INFO,
  type ConsultCourseOption,
} from '../data/siteData';

interface ClosingCtaSectionProps {
  selectedCourse: ConsultCourseOption | '';
  onCourseChange: (course: ConsultCourseOption | '') => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

interface FeedbackState {
  message: string;
  showActions: boolean;
}

export function ClosingCtaSection({
  selectedCourse,
  onCourseChange,
  nameInputRef,
}: ClosingCtaSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [level, setLevel] = useState('');
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string>(
    `mailto:${CONTACT_INFO.consultRecipientEmail}`
  );
  const [lastSummaryText, setLastSummaryText] = useState('');
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopySummary = async () => {
    if (!lastSummaryText) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(lastSummaryText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = lastSummaryText;
        textarea.setAttribute('readonly', '');
        textarea.className = 'fixed -left-[9999px]';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedPhone || !level || !selectedCourse) {
      setFeedback({
        message: '이름, 휴대전화번호, 현재 영어 수준, 관심 코스를 모두 입력·선택해 주세요.',
        showActions: false,
      });
      return;
    }

    if (!consent) {
      setFeedback({
        message: '개인정보 수집 및 이용 동의에 체크해 주세요.',
        showActions: false,
      });
      return;
    }

    const subject = `[GLOBAL TALK] 무료 상담 신청 - ${trimmedName}`;
    const bodyLines = [
      'GLOBAL TALK ENGLISH 무료 상담 신청서',
      '',
      `- 이름: ${trimmedName}`,
      `- 휴대전화번호: ${trimmedPhone}`,
      `- 현재 영어 수준: ${level}`,
      `- 관심 코스: ${selectedCourse}`,
    ];
    const summaryText = bodyLines.join('\n');
    const mailtoUrl = `mailto:${CONTACT_INFO.consultRecipientEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(summaryText)}`;

    setLastSummaryText(summaryText);
    setMailtoHref(mailtoUrl);
    setCopied(false);
    setIsSubmitting(true);
    setFeedback({
      message: '상담 신청 내용을 전송하고 있습니다...',
      showActions: false,
    });

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${CONTACT_INFO.consultRecipientEmail}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: subject,
            이름: trimmedName,
            휴대전화번호: trimmedPhone,
            현재영어수준: level,
            관심코스: selectedCourse,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      await response.json();

      setFeedback({
        message: '무료 상담 신청이 정상 접수되었습니다. 빠른 시일 내에 연락드리겠습니다.',
        showActions: false,
      });
      setName('');
      setPhone('');
      setLevel('');
      onCourseChange('');
      setConsent(false);
    } catch {
      setFeedback({
        message: '메일 앱으로 바로 연결해 드립니다. (창이 열리지 않으면 아래 버튼을 눌러 전송해 주세요.)',
        showActions: true,
      });
      const tempLink = document.createElement('a');
      tempLink.href = mailtoUrl;
      tempLink.target = '_blank';
      tempLink.rel = 'noopener noreferrer';
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact-cta"
      className="scroll-mt-20 bg-gradient-to-r from-accent to-accent-hover py-section-mobile lg:py-section-desktop"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="max-w-2xl mx-auto rounded-lg bg-surface border border-outline-variant shadow-lg p-6 md:p-10 text-on-surface">
          <div className="flex flex-col gap-gutter-xs pb-5 border-b border-outline-variant">
            <h2 className="font-headline text-headline-md text-primary text-balance">
              무료 상담 신청서
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              아래 항목을 입력해 주세요. 신청 완료 시 담당 컨설턴트가 확인 후 빠르게 연락드립니다.
            </p>
          </div>

          <form
            id="consultation-form"
            onSubmit={handleSubmit}
            className="pt-6 flex flex-col gap-gutter-md"
            noValidate
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="consult-name"
                  className="font-label text-label-md text-primary"
                >
                  이름
                </label>
                <input
                  ref={nameInputRef}
                  id="consult-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    if (feedback) setFeedback(null);
                  }}
                  placeholder="성함을 입력해 주세요"
                  className="w-full rounded-md border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="consult-phone"
                  className="font-label text-label-md text-primary"
                >
                  휴대전화번호
                </label>
                <input
                  id="consult-phone"
                  name="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(event) => {
                    setPhone(event.target.value);
                    if (feedback) setFeedback(null);
                  }}
                  placeholder="010-0000-0000"
                  className="w-full rounded-md border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant tabular-nums focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="consult-level"
                  className="font-label text-label-md text-primary"
                >
                  현재 영어 수준
                </label>
                <select
                  id="consult-level"
                  name="level"
                  required
                  value={level}
                  onChange={(event) => {
                    setLevel(event.target.value);
                    if (feedback) setFeedback(null);
                  }}
                  className={`w-full rounded-md border border-outline-variant bg-surface px-4 py-3 font-body text-body-md focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    level ? 'text-on-surface' : 'text-on-surface-variant'
                  }`}
                >
                  <option value="" disabled>
                    수준을 선택해 주세요
                  </option>
                  {CONSULT_LEVEL_OPTIONS.map((option) => (
                    <option key={option} value={option} className="text-on-surface">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="consult-course"
                  className="font-label text-label-md text-primary"
                >
                  관심 코스
                </label>
                <select
                  id="consult-course"
                  name="course"
                  required
                  value={selectedCourse}
                  onChange={(event) => {
                    onCourseChange(event.target.value as ConsultCourseOption | '');
                    if (feedback) setFeedback(null);
                  }}
                  className={`w-full rounded-md border border-outline-variant bg-surface px-4 py-3 font-body text-body-md focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    selectedCourse ? 'text-on-surface' : 'text-on-surface-variant'
                  }`}
                >
                  <option value="" disabled>
                    코스를 선택해 주세요
                  </option>
                  {CONSULT_COURSE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="text-on-surface">
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <label className="rounded-md bg-surface-container-low border border-outline-variant px-4 py-3.5 flex items-center gap-gutter-sm cursor-pointer">
              <input
                id="consult-consent"
                name="consent"
                type="checkbox"
                required
                checked={consent}
                onChange={(event) => {
                  setConsent(event.target.checked);
                  if (feedback) setFeedback(null);
                }}
                className="w-4 h-4 rounded-sm border-outline text-primary accent-primary focus:ring-primary shrink-0"
              />
              <span className="font-body text-body-md text-on-surface">
                상담 일정 안내를 위한 개인정보 수집 및 이용에 동의합니다.
              </span>
            </label>

            {feedback && (
              <div
                id="consult-feedback"
                role="status"
                aria-live="polite"
                className="rounded-md bg-surface-container p-4 flex flex-col gap-gutter-sm text-primary"
              >
                <p id="consult-feedback-text" className="font-label text-label-md">
                  {feedback.message}
                </p>
                {feedback.showActions && (
                  <div
                    id="consult-fallback-actions"
                    className="flex flex-wrap items-center gap-gutter-sm"
                  >
                    <a
                      id="consult-mailto-link"
                      href={mailtoHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:opacity-90 transition-opacity duration-state-change"
                    >
                      메일 앱으로 직접 보내기
                    </a>
                    <button
                      id="consult-copy-btn"
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-surface text-primary border border-primary font-label text-label-md hover:bg-surface-container-low transition-colors duration-state-change cursor-pointer"
                    >
                      {copied ? '복사 완료!' : '신청 내용 복사하기'}
                    </button>
                  </div>
                )}
              </div>
            )}

            <button
              id="consult-submit-btn"
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-6 py-4 rounded-full bg-primary text-on-primary hover:opacity-90 transition-opacity duration-state-change shadow-sm cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span className="font-label text-label-lg">무료 상담 신청하기</span>
              <svg
                aria-hidden="true"
                className="w-5 h-5 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </button>

            <p className="font-label text-label-sm text-on-surface-variant text-center">
              * 입력하신 정보는 무료 상담 및 레벨 진단 안내 목적으로만 안전하게 사용됩니다.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
