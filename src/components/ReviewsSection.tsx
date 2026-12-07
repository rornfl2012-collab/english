import { REVIEWS } from '../data/siteData';
import { SmartImage } from './SmartImage';

interface ReviewsSectionProps {
  onOpenAllReviews: () => void;
}

export function ReviewsSection({ onOpenAllReviews }: ReviewsSectionProps) {
  const featuredReviews = REVIEWS.filter((review) => review.featured);

  return (
    <section
      id="reviews"
      className="scroll-mt-20 bg-surface-container-low py-section-mobile lg:py-section-desktop"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-display text-label-md text-on-surface-variant tracking-wider uppercase">
              REAL STORIES
            </span>
            <h2 className="font-headline text-headline-md text-primary text-balance">
              결과로 증명하는 수강생 변화
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenAllReviews}
            className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-surface text-primary border border-primary hover:bg-surface-container transition-colors duration-state-change shrink-0 self-start md:self-auto cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span className="font-label text-label-lg">후기 전체 보기</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {featuredReviews.map((review) => (
            <article
              key={review.id}
              className="h-full rounded-lg bg-surface border border-outline-variant p-6 shadow-sm flex flex-col justify-between gap-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-title text-title-lg text-primary text-balance">
                  {review.headline}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {review.body}
                </p>
              </div>
              <div className="flex items-center gap-gutter-md pt-4 border-t border-outline-variant">
                <SmartImage
                  src={review.avatar}
                  alt={
                    review.avatar
                      ? `${review.author} 수강생(${review.role}) 프로필 사진`
                      : `${review.author} 수강생(${review.role}) 프로필 이니셜`
                  }
                  fallbackVariant="avatar"
                  avatarTone={review.avatarTone}
                  fallbackLabel={review.author}
                  className="w-12 h-12 rounded-full object-cover object-top border border-outline-variant shrink-0"
                />
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-primary">{review.author}</span>
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {review.role} · {review.duration}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
