import { COURSES, type CourseKey } from '../data/siteData';
import { SmartImage } from './SmartImage';

interface CoursesSectionProps {
  onSelectCourseConsult: (courseId: CourseKey) => void;
}

export function CoursesSection({ onSelectCourseConsult }: CoursesSectionProps) {
  return (
    <section
      id="courses"
      className="scroll-mt-20 bg-surface py-section-mobile lg:py-section-desktop"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col gap-gutter-xl">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
          <span className="font-display text-label-md text-on-surface-variant tracking-wider uppercase">
            POPULAR COURSES
          </span>
          <h2 className="font-headline text-headline-md text-primary text-balance">
            목표와 일정에 맞는 대표 코스
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            수강료와 세부 일정은 무료 레벨 진단 후 개인 목표에 맞춰 가장 합리적인 플랜으로 안내해 드립니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {COURSES.map((course) => (
            <article
              key={course.id}
              className={`h-full rounded-lg bg-surface overflow-hidden flex flex-col transition-shadow duration-state-change ${
                course.isRecommended
                  ? 'border-2 border-primary shadow-md'
                  : 'border border-outline-variant shadow-sm hover:shadow-md'
              }`}
            >
              <SmartImage
                src={course.image}
                alt={course.imageAlt}
                fallbackVariant="course"
                fallbackLabel={course.tier}
                fallbackSubLabel={course.title}
                className="w-full aspect-video object-cover"
              />
              <div className="p-6 flex flex-col gap-gutter-md flex-1">
                <header className="flex flex-col gap-gutter-xs">
                  {course.badgeText ? (
                    <span className="font-display text-label-sm px-3 py-0.5 rounded-full bg-accent text-on-accent self-start whitespace-nowrap">
                      {course.badgeText}
                    </span>
                  ) : (
                    <span className="font-display text-label-sm text-on-surface-variant">
                      {course.tier}
                    </span>
                  )}
                  <h3 className="font-headline text-headline-sm text-primary">{course.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {course.subtitle}
                  </p>
                </header>

                <ul className="flex flex-col gap-gutter-sm flex-1 text-body-md text-on-surface">
                  {course.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-gutter-sm">
                      <svg
                        aria-hidden="true"
                        className="w-4 h-4 text-success shrink-0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <footer className="pt-4 border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() => onSelectCourseConsult(course.id)}
                    className={`w-full inline-flex items-center justify-center px-6 py-3 rounded-full transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                      course.ctaVariant === 'accent'
                        ? 'bg-accent text-on-accent hover:bg-accent-hover'
                        : 'bg-surface text-primary border border-primary hover:bg-surface-container'
                    }`}
                  >
                    <span className="font-label text-label-lg">상담받기</span>
                  </button>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
