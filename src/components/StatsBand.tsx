import { useEffect, useRef, useState } from 'react';
import { STATS, type StatItem } from '../data/siteData';

function AnimatedStat({ stat, active }: { stat: StatItem; active: boolean }) {
  const [text, setText] = useState(stat.displayValue);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (!active || animatedRef.current || typeof stat.target !== 'number') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setText(stat.displayValue);
      animatedRef.current = true;
      return;
    }

    animatedRef.current = true;
    const target = stat.target;
    const suffix = stat.suffix ?? '';
    const duration = 700;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      setText(`${value.toLocaleString('ko-KR')}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setText(stat.displayValue);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, stat]);

  return (
    <div className="flex flex-col items-center gap-gutter-xs">
      <span
        className={`font-display text-display-lg-mobile lg:text-display-lg tabular-nums ${
          stat.isAccent ? 'text-accent' : 'text-on-primary'
        }`}
      >
        {text}
      </span>
      <span className="font-body text-body-md text-secondary">{stat.label}</span>
    </div>
  );
}

interface StatsBandProps {
  onOpenCenters: () => void;
}

export function StatsBand({ onOpenCenters }: StatsBandProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-primary text-on-primary py-12 lg:py-16">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg text-center">
          {STATS.map((stat) =>
            stat.id === 'centers' ? (
              <button
                key={stat.id}
                type="button"
                onClick={onOpenCenters}
                className="group rounded-lg p-2 -m-2 hover:bg-on-primary/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                title="수도권 6개 직영 센터 위치 보기"
              >
                <AnimatedStat stat={stat} active={visible} />
              </button>
            ) : (
              <AnimatedStat key={stat.id} stat={stat} active={visible} />
            )
          )}
        </div>
      </div>
    </section>
  );
}
