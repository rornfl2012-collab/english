import { useState, type FormEvent, type RefObject } from 'react';
import {
  CONSULT_COURSE_OPTIONS,
  CONSULT_LEVEL_OPTIONS,
  CONTACT_INFO,
  type ConsultCourseOption,
} from '../data/siteData';

// ※ 환경 변수(VITE_WEB3FORMS_ACCESS_KEY)가 설정되어 있으면 우선 사용하며,
// 미설정 시 Stitch에 입력된 공개용 Web3Forms Access Key를 사용합니다.
const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'a38e8591-7358-431b-bc2e-6db336d2bd75';

interface ClosingCtaSectionProps {
  selectedCourse: ConsultCourseOption | '';
  onCourseChange: (course: ConsultCourseOption | '') => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

interface FeedbackState {
  message: string;
  isError: boolean;
}

export function ClosingCtaSection({
  selectedCourse,
  onCourseChange,
  nameInputRef,
}: ClosingCtaSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [level, setLevel] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const clearFeedback = () => {
    if (feedback) setFeedback(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (
      !trimmedName ||
      !trimmedPhone ||
      !trimmedEmail ||
      !level ||
      !selectedCourse ||
      !trimmedMessage
    ) {
      setFeedback({
        message:
          '이름, 휴대전화번호, 이메일, 현재 영어 수준, 관심 코스, 상담 내용을 모두 입력·선택해 주세요.',
        isError: true,
      });
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setFeedback({
        message: '올바른 이메일 주소 형식을 입력해 주세요.',
        isError: true,
      });
      return;
    }

    const phoneDigits = trimmedPhone.replace(/[^0-9]/g, '');
    if (phoneDigits.length < 9) {
      setFeedback({
        message: '올바른 휴대전화번호를 입력해 주세요.',
        isError: true,
      });
      return;
    }

    if (!consent) {
      setFeedback({
        message: '개인정보 수집 및 이용 동의에 체크해 주세요.',
        isError: true,
      });
      return;
    }

    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      setFeedback({
        message:
          '이메일 발송 설정(Web3Forms Access Key)이 아직 완료되지 않아 신청서를 전송할 수 없습니다. 관리자에게 문의해 주세요.',
        isError: true,
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback({
      message: '상담 신청 내용을 전송하고 있습니다...',
      isError: false,
    });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'GLOBAL TALK ENGLISH 상담신청',
          from_name: 'GLOBAL TALK ENGLISH',
          replyto: trimmedEmail,
          name: trimmedName,
          phone: trimmedPhone,
          email: trimmedEmail,
          level,
          course: selectedCourse,
          message: trimmedMessage,
        }),
      });

      const rawText = await response.text();
      let data: { success?: boolean; message?: string } | null = null;
      try {
        data = rawText ? (JSON.parse(rawText) as { success?: boolean; message?: string }) : null;
      } catch (parseErr) {
        console.error(
          '[Web3Forms] JSON 파싱 오류:',
          parseErr,
          'HTTP:',
          response.status,
          'Body:',
          rawText
        );
      }

      const apiSuccess = Boolean(data && data.success === true);
      const apiMessage = data && data.message ? String(data.message) : '';
      console.info('[Web3Forms] 응답 확인:', {
        httpStatus: response.status,
        ok: response.ok,
        success: apiSuccess,
        message: apiMessage,
      });

      if (!response.ok || !apiSuccess) {
        const lowerMsg = apiMessage.toLowerCase();
        const apiError = new Error(apiMessage || `HTTP ${response.status}`) as Error & {
          httpStatus?: number;
          errorType?: 'RATE_LIMIT' | 'INVALID_KEY' | 'API_ERROR';
        };
        apiError.httpStatus = response.status;
        if (
          response.status === 429 ||
          lowerMsg.includes('limit') ||
          lowerMsg.includes('too many')
        ) {
          apiError.errorType = 'RATE_LIMIT';
        } else if (
          response.status === 400 ||
          response.status === 401 ||
          response.status === 403 ||
          lowerMsg.includes('access_key') ||
          lowerMsg.includes('key')
        ) {
          apiError.errorType = 'INVALID_KEY';
        } else {
          apiError.errorType = 'API_ERROR';
        }
        throw apiError;
      }

      setFeedback({
        message:
          '무료 상담 신청이 정상적으로 발송되었습니다. 담당 컨설턴트 확인 후 빠르게 연락드리겠습니다.',
        isError: false,
      });
      setName('');
      setPhone('');
      setEmail('');
      setLevel('');
      onCourseChange('');
      setMessage('');
      setConsent(false);
    } catch (err) {
      console.error('[Web3Forms] 발송 실패:', err);
      const typedErr = err as { errorType?: 'RATE_LIMIT' | 'INVALID_KEY' | 'API_ERROR' } | null;
      let userMsg = `이메일 발송에 실패했습니다. 잠시 후 다시 시도하시거나 대표전화(${CONTACT_INFO.phone})로 문의해 주세요.`;
      if (!typedErr || !typedErr.errorType) {
        userMsg =
          '네트워크 연결 오류로 이메일을 발송하지 못했습니다. 인터넷 연결을 확인한 뒤 다시 시도해 주세요.';
      } else if (typedErr.errorType === 'INVALID_KEY') {
        userMsg =
          '이메일 발송 인증 키(Access Key)가 올바르지 않거나 활성화되지 않아 발송에 실패했습니다.';
      } else if (typedErr.errorType === 'RATE_LIMIT') {
        userMsg = '단시간 내 요청이 많아 전송이 제한되었습니다. 잠시 후 다시 시도해 주세요.';
      }
      setFeedback({
        message: userMsg,
        isError: true,
      });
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
                    clearFeedback();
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
                    clearFeedback();
                  }}
                  placeholder="010-0000-0000"
                  className="w-full rounded-md border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant tabular-nums focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="consult-email"
                className="font-label text-label-md text-primary"
              >
                이메일
              </label>
              <input
                id="consult-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  clearFeedback();
                }}
                placeholder="답변받으실 이메일 주소를 입력해 주세요"
                className="w-full rounded-md border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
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
                    clearFeedback();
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
                    clearFeedback();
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

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="consult-message"
                className="font-label text-label-md text-primary"
              >
                상담 내용
              </label>
              <textarea
                id="consult-message"
                name="message"
                rows={3}
                required
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  clearFeedback();
                }}
                placeholder="희망 상담 시간대나 궁금한 점을 자유롭게 입력해 주세요"
                className="w-full rounded-md border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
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
                  clearFeedback();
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
                className={`rounded-md p-4 text-primary ${
                  feedback.isError
                    ? 'bg-surface-container-low border border-accent'
                    : 'bg-surface-container'
                }`}
              >
                <p id="consult-feedback-text" className="font-label text-label-md">
                  {feedback.message}
                </p>
              </div>
            )}

            <button
              id="consult-submit-btn"
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-6 py-4 rounded-full bg-primary text-on-primary hover:opacity-90 transition-opacity duration-state-change shadow-sm cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span id="consult-submit-label" className="font-label text-label-lg">
                {isSubmitting ? '전송 중...' : '무료 상담 신청하기'}
              </span>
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
