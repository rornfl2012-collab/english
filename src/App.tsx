import { useCallback, useEffect, useRef, useState } from 'react';
import { CentersModal } from './components/CentersModal';
import { ClosingCtaSection } from './components/ClosingCtaSection';
import { ContactModal, type ContactFocus } from './components/ContactModal';
import { CoursesSection } from './components/CoursesSection';
import { FaqModal } from './components/FaqModal';
import { FaqSection } from './components/FaqSection';
import { FloatingCta } from './components/FloatingCta';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MethodSection } from './components/MethodSection';
import { ProgramModal, type ProgramTab } from './components/ProgramModal';
import { ReviewsModal } from './components/ReviewsModal';
import { ReviewsSection } from './components/ReviewsSection';
import { StatsBand } from './components/StatsBand';
import { WhySection } from './components/WhySection';
import { NAV_ITEMS, type CourseKey } from './data/siteData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('top');

  // Direct contact modal (no login / DB / payment / booking forms)
  const [contactOpen, setContactOpen] = useState(false);
  const [contactFocus, setContactFocus] = useState<ContactFocus>('all');
  const [contactCourse, setContactCourse] = useState<CourseKey | 'general'>('general');
  const [contactCenterId, setContactCenterId] = useState<string | undefined>(undefined);
  const [contactNote, setContactNote] = useState<string>('');

  // Content guide modals
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);
  const [centersOpen, setCentersOpen] = useState(false);

  const [programOpen, setProgramOpen] = useState(false);
  const [programStepIndex, setProgramStepIndex] = useState(0);
  const [programTab, setProgramTab] = useState<ProgramTab>('steps');

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleCopyText = useCallback(
    async (value: string, label: string) => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = value;
          textarea.setAttribute('readonly', '');
          textarea.className = 'fixed -left-[9999px]';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }
        const preview = value.includes('\n') ? label : `${label}(${value})`;
        showToast(`${preview}가 복사되었습니다.`);
      } catch {
        showToast(`${label} 복사에 실패했습니다. 직접 선택해 복사해 주세요.`);
      }
    },
    [showToast]
  );

  // Active nav scroll-spy using viewport-accurate getBoundingClientRect
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id).filter((id) => id !== 'top');

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportBottom = scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 160) {
        setActiveSection('top');
        return;
      }

      if (docHeight - viewportBottom < 80) {
        setActiveSection('contact-cta');
        return;
      }

      const headerOffset = 140;
      let current = 'top';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rectTop = el.getBoundingClientRect().top + scrollY;
        if (rectTop - headerOffset <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const openContact = useCallback(
    (options?: {
      focus?: ContactFocus;
      course?: CourseKey | 'general';
      centerId?: string;
      note?: string;
    }) => {
      setContactFocus(options?.focus ?? 'all');
      setContactCourse(options?.course ?? 'general');
      setContactCenterId(options?.centerId);
      setContactNote(options?.note ?? '');
      setContactOpen(true);
    },
    []
  );

  const openProgram = useCallback((stepIndex = 0, tab: ProgramTab = 'steps') => {
    setProgramStepIndex(stepIndex);
    setProgramTab(tab);
    setProgramOpen(true);
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-surface text-on-surface font-body antialiased selection:bg-secondary selection:text-primary pb-14 lg:pb-0">
      <Header
        activeSection={activeSection}
        onOpenConsult={() => openContact({ focus: 'email' })}
        onOpenPhone={() => openContact({ focus: 'phone' })}
      />

      <main id="top">
        <HeroSection onOpenConsult={() => openContact({ focus: 'email' })} />

        <StatsBand onOpenCenters={() => setCentersOpen(true)} />

        <WhySection />

        <MethodSection onOpenProgram={openProgram} />

        <CoursesSection
          onSelectCourseConsult={(courseId) =>
            openContact({ focus: 'all', course: courseId })
          }
        />

        <ReviewsSection onOpenAllReviews={() => setReviewsOpen(true)} />

        <FaqSection onOpenAllFaq={() => setFaqOpen(true)} />

        <ClosingCtaSection
          onOpenPhone={() => openContact({ focus: 'phone' })}
          onOpenConsult={() => openContact({ focus: 'email' })}
        />
      </main>

      <Footer
        onCopyText={handleCopyText}
        onOpenCenters={() => setCentersOpen(true)}
      />

      <FloatingCta
        onOpenPhone={() => openContact({ focus: 'phone' })}
        onOpenConsult={() => openContact({ focus: 'email' })}
      />

      {/* Interactive Modals (user-triggered only) */}
      <ContactModal
        open={contactOpen}
        initialFocus={contactFocus}
        initialCourse={contactCourse}
        initialCenterId={contactCenterId}
        initialNote={contactNote}
        onClose={() => setContactOpen(false)}
        onCopyText={handleCopyText}
      />

      <ReviewsModal
        open={reviewsOpen}
        onClose={() => setReviewsOpen(false)}
        onOpenConsult={() => openContact({ focus: 'email' })}
      />

      <FaqModal
        open={faqOpen}
        onClose={() => setFaqOpen(false)}
        onOpenConsult={() => openContact({ focus: 'email' })}
      />

      <ProgramModal
        open={programOpen}
        initialStepIndex={programStepIndex}
        initialTab={programTab}
        onClose={() => setProgramOpen(false)}
        onBookWithRecommendation={(course, note) =>
          openContact({ focus: 'email', course, note })
        }
      />

      <CentersModal
        open={centersOpen}
        onClose={() => setCentersOpen(false)}
        onCopyText={handleCopyText}
        onContactCenter={(centerId) => openContact({ focus: 'all', centerId })}
      />

      {/* Copy Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-8 left-1/2 z-50 max-w-[calc(100vw-2rem)] px-5 py-3 rounded-full bg-primary text-on-primary shadow-lg font-label text-label-md text-center sm:whitespace-nowrap animate-toast-enter"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
