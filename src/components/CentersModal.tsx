import { CENTERS } from '../data/siteData';
import { ModalFrame } from './ModalFrame';

interface CentersModalProps {
  open: boolean;
  onClose: () => void;
  onCopyText: (value: string, label: string) => void;
  onContactCenter: (centerId: string) => void;
}

export function CentersModal({
  open,
  onClose,
  onCopyText,
  onContactCenter,
}: CentersModalProps) {
  return (
    <ModalFrame
      open={open}
      onClose={onClose}
      eyebrow="LEARNING CENTERS"
      title="수도권 6개 직영 러닝 센터"
      maxWidthClass="max-w-3xl"
    >
      <div className="flex flex-col gap-5">
        <p className="font-body text-body-md text-on-surface-variant">
          등록 지점과 관계없이 6개 센터 모두 교차 이용할 수 있으며, 당일 일정에 따라 실시간 화상 수업으로 자유 전환이 가능합니다.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CENTERS.map((center) => (
            <article
              key={center.id}
              className="rounded-lg bg-surface border border-outline-variant p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <h3 className="font-title text-title-lg text-primary">{center.name}</h3>
                <p className="font-label text-label-md text-primary/80">{center.subway}</p>
                <p className="font-body text-label-md text-on-surface-variant">{center.address}</p>
                <p className="font-body text-label-sm text-on-surface-variant pt-1">
                  {center.rooms}
                </p>
                <div className="font-body text-label-sm text-on-surface-variant tabular-nums pt-1">
                  평일 {center.weekdayHours} · 토요일 {center.saturdayHours}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-outline-variant">
                <button
                  type="button"
                  onClick={() => onCopyText(center.phone, `${center.name} 전화번호`)}
                  className="px-3.5 py-2 rounded-full border border-outline text-label-sm font-label text-primary hover:bg-surface-container-low transition-colors tabular-nums cursor-pointer whitespace-nowrap"
                >
                  {center.phone} 복사
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onContactCenter(center.id);
                  }}
                  className="flex-1 px-4 py-2 rounded-full bg-primary text-on-primary hover:opacity-90 transition-opacity font-label text-label-sm cursor-pointer whitespace-nowrap"
                >
                  상담 안내 보기
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="text-label-sm text-on-surface-variant">
          ※ 모든 지점 주소와 전화번호는 포트폴리오용 예시 정보입니다.
        </p>
      </div>
    </ModalFrame>
  );
}
