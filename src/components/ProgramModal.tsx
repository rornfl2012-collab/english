import { useEffect, useState } from 'react';
import {
  COURSES,
  LEARNING_STEPS,
  LEVEL_QUIZ_QUESTIONS,
  LEVEL_STAGES,
  SAMPLE_WEEKLY_SCHEDULE,
  type CourseKey,
} from '../data/siteData';
import { ModalFrame } from './ModalFrame';

export type ProgramTab = 'steps' | 'levels' | 'quiz';

interface ProgramModalProps {
  open: boolean;
  initialStepIndex?: number;
  initialTab?: ProgramTab;
  onClose: () => void;
  onBookWithRecommendation: (course: CourseKey, note: string) => void;
}

export function ProgramModal({
  open,
  initialStepIndex = 0,
  initialTab = 'steps',
  onClose,
  onBookWithRecommendation,
}: ProgramModalProps) {
  const [tab, setTab] = useState<ProgramTab>(initialTab);
  const [stepIdx, setStepIdx] = useState(initialStepIndex);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setStepIdx(initialStepIndex);
    }
  }, [open, initialStepIndex, initialTab]);

  const activeStep = LEARNING_STEPS[stepIdx] ?? LEARNING_STEPS[0];
  const answeredCount = Object.keys(answers).length;
  const quizComplete = answeredCount === LEVEL_QUIZ_QUESTIONS.length;

  const quizResult = (() => {
    if (!quizComplete) return null;
    const total = Object.values(answers).reduce((sum, score) => sum + score, 0);
    if (total <= 6) {
      return {
        level: 'L1 – L2 (Starter · Elementary)',
        course: 'basic' as CourseKey,
        title: '기초 회화 스타터 추천',
        summary:
          '부담 없는 주 2회 소그룹 수업과 15분 모바일 예습으로 영어 울렁증을 깨고 일상 문장을 만드는 흐름이 가장 잘 맞습니다.',
      };
    }
    if (total <= 11) {
      return {
        level: 'L2 – L4 (Intermediate)',
        course: 'standard' as CourseKey,
        title: 'Standard 인텐시브 추천',
        summary:
          '소그룹 토론과 주 1회 1:1 발음·문장 코칭을 병행하면 문장 길이와 즉각 반응 속도를 가장 빠르게 끌어올릴 수 있습니다.',
      };
    }
    return {
      level: 'L4 – L6 (Advanced · Executive)',
      course: 'premium' as CourseKey,
      title: '1:1 비즈니스 마스터 추천',
      summary:
        '전담 원어민 1:1 집중 세션과 발표·이메일 스크립트 첨삭으로 글로벌 회의·면접 등 실무 목표를 단기간에 달성하세요.',
    };
  })();

  const recommendedCourseObj = quizResult
    ? COURSES.find((c) => c.id === quizResult.course)
    : null;

  return (
    <ModalFrame
      open={open}
      onClose={onClose}
      eyebrow="LEARNING PROGRAM"
      title="GLOBAL TALK 학습 프로그램 가이드"
      maxWidthClass="max-w-3xl"
    >
      <div className="flex flex-col gap-6">
        {/* 탭 전환 */}
        <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-surface-container-low border border-outline-variant">
          {(
            [
              { key: 'steps', label: '4단계 순환 학습' },
              { key: 'levels', label: '레벨 · 시간표' },
              { key: 'quiz', label: '1분 셀프 진단' },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`py-2 px-2 sm:px-3 rounded-full font-label text-label-sm sm:text-label-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                tab === item.key
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'steps' && (
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {LEARNING_STEPS.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStepIdx(index)}
                  className={`rounded-lg p-3 text-left border transition-colors cursor-pointer ${
                    stepIdx === index
                      ? 'bg-surface-container border-primary text-primary'
                      : 'bg-surface border-outline-variant text-on-surface-variant hover:text-primary'
                  }`}
                >
                  <div className="font-display text-label-sm tabular-nums">{item.step}</div>
                  <div className="font-title text-label-md text-primary mt-0.5">{item.title}</div>
                </button>
              ))}
            </div>

            <div className="rounded-lg bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`font-display text-label-md px-3 py-1 rounded-full tabular-nums ${
                    activeStep.isAccent
                      ? 'bg-accent text-on-accent'
                      : 'bg-primary text-on-primary'
                  }`}
                >
                  {activeStep.step}
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  {activeStep.duration} · {activeStep.format}
                </span>
              </div>

              <div>
                <h3 className="font-headline text-headline-sm text-primary">{activeStep.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant mt-1">
                  {activeStep.description}
                </p>
              </div>

              <ul className="flex flex-col gap-2.5 pt-2 border-t border-outline-variant">
                {activeStep.highlights.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-body-md text-on-surface">
                    <svg
                      aria-hidden="true"
                      className="w-4 h-4 text-success shrink-0 mt-1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setTab('quiz')}
                className="text-left text-label-md text-primary underline underline-offset-4 hover:opacity-80 cursor-pointer"
              >
                1분 셀프 레벨 진단 먼저 해보기 →
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookWithRecommendation('standard', '4단계 순환 학습 상세 상담 문의');
                }}
                className="px-6 py-2.5 rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors font-label text-label-lg cursor-pointer whitespace-nowrap self-start sm:self-auto"
              >
                전화·이메일 상담 안내
              </button>
            </div>
          </div>
        )}

        {tab === 'levels' && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="font-title text-title-lg text-primary">6단계 말하기 레벨 체계</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {LEVEL_STAGES.map((stage) => (
                  <div
                    key={stage.code}
                    className="rounded-lg border border-outline-variant bg-surface p-4 flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between text-label-sm">
                      <span className="font-display font-bold text-primary tabular-nums">
                        {stage.code} · {stage.name}
                      </span>
                      <span className="font-display text-on-surface-variant tabular-nums">
                        CEFR {stage.cefr}
                      </span>
                    </div>
                    <p className="font-body text-label-md text-on-surface-variant">
                      {stage.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-title text-title-lg text-primary">
                직장인 온·오프라인 병행 주간 시간표 (예시)
              </h3>
              <div className="rounded-lg border border-outline-variant overflow-x-auto">
                <table className="w-full min-w-[440px] text-left border-collapse">
                  <thead className="bg-surface-container-low text-label-sm text-on-surface-variant">
                    <tr>
                      <th className="py-2.5 px-4 font-semibold whitespace-nowrap">요일</th>
                      <th className="py-2.5 px-4 font-semibold whitespace-nowrap">시간</th>
                      <th className="py-2.5 px-4 font-semibold whitespace-nowrap">방식</th>
                      <th className="py-2.5 px-4 font-semibold">수업 내용</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant text-label-md">
                    {SAMPLE_WEEKLY_SCHEDULE.map((row) => (
                      <tr key={`${row.day}-${row.time}`} className="bg-surface">
                        <td className="py-3 px-4 font-semibold text-primary whitespace-nowrap">{row.day}</td>
                        <td className="py-3 px-4 font-display tabular-nums text-on-surface whitespace-nowrap">
                          {row.time}
                        </td>
                        <td className="py-3 px-4 text-on-surface-variant whitespace-nowrap">{row.mode}</td>
                        <td className="py-3 px-4 text-on-surface">{row.title}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === 'quiz' && (
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between text-label-sm text-on-surface-variant">
              <span>4개 문항을 선택하면 예상 레벨과 추천 코스를 안내해 드립니다.</span>
              <span className="font-display font-semibold text-primary tabular-nums">
                {answeredCount} / {LEVEL_QUIZ_QUESTIONS.length}
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {LEVEL_QUIZ_QUESTIONS.map((q, idx) => (
                <div
                  key={q.id}
                  className="rounded-lg border border-outline-variant p-4 flex flex-col gap-2.5"
                >
                  <p className="font-title text-title-md text-primary">
                    {idx + 1}. {q.question}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => {
                      const selected = answers[q.id] === opt.score;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [q.id]: opt.score,
                            }))
                          }
                          className={`text-left px-3.5 py-2.5 rounded-md border text-label-md transition-colors cursor-pointer ${
                            selected
                              ? 'bg-primary text-on-primary border-primary'
                              : 'bg-surface text-on-surface border-outline-variant hover:border-primary/50 hover:bg-surface-container-low'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {quizResult && recommendedCourseObj && (
              <div className="rounded-lg bg-surface-container border border-primary/20 p-5 flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-label-sm text-primary font-bold">
                    예상 단계: {quizResult.level}
                  </span>
                  <button
                    type="button"
                    onClick={() => setAnswers({})}
                    className="text-label-sm text-primary underline underline-offset-4 cursor-pointer"
                  >
                    다시 선택
                  </button>
                </div>
                <h3 className="font-headline text-headline-sm text-primary">{quizResult.title}</h3>
                <p className="font-body text-body-md text-on-secondary">{quizResult.summary}</p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBookWithRecommendation(
                        quizResult.course,
                        `[셀프 진단 결과] 예상 단계: ${quizResult.level} / 추천 코스: ${recommendedCourseObj.title}`
                      );
                    }}
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors font-label text-label-lg cursor-pointer shadow-sm"
                  >
                    이 결과로 상담 안내 받기
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </ModalFrame>
  );
}
