import { LEARNING_STEPS } from '../data/siteData';

interface MethodSectionProps {
  onOpenProgram: (stepIndex?: number, initialTab?: 'steps' | 'levels' | 'quiz') => void;
}

export function MethodSection({ onOpenProgram }: MethodSectionProps) {
  return (
    <section
      id="method"
      className="scroll-mt-20 bg-surface-container py-section-mobile lg:py-section-desktop"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-display text-label-md text-on-secondary tracking-wider uppercase">
              LEARNING METHOD
            </span>
            <h2 className="font-headline text-headline-md text-primary text-balance">
              예습부터 실전까지 4단계 순환 학습
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenProgram(0, 'steps')}
            className="inline-flex items-center justify-center gap-gutter-sm px-6 py-2.5 rounded-full bg-primary text-on-primary hover:opacity-90 transition-opacity duration-state-change shrink-0 self-start md:self-auto cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span className="font-label text-label-lg">프로그램 보기</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {LEARNING_STEPS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenProgram(index, 'steps')}
              className="text-left rounded-lg bg-surface p-6 shadow-sm flex flex-col gap-gutter-md hover:-translate-y-0.5 transition-transform duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span
                className={`font-display text-label-md px-3 py-1 rounded-full self-start tabular-nums ${
                  item.isAccent
                    ? 'text-on-accent bg-accent'
                    : 'text-primary bg-surface-container'
                }`}
              >
                {item.step}
              </span>
              <h3 className="font-title text-title-lg text-primary">{item.title}</h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {item.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
