import { useEffect, useRef, type ReactNode } from 'react';

interface ModalFrameProps {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  maxWidthClass?: string;
  children: ReactNode;
}

export function ModalFrame({
  open,
  onClose,
  title,
  eyebrow,
  maxWidthClass = 'max-w-2xl',
  children,
}: ModalFrameProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const rafId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-primary/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={`w-full ${maxWidthClass} max-h-[90vh] flex flex-col rounded-xl bg-surface border border-outline-variant shadow-xl overflow-hidden animate-modal-enter`}
      >
        <div className="flex items-start justify-between gap-gutter-md px-5 sm:px-6 py-4 sm:py-5 border-b border-outline-variant bg-surface shrink-0">
          <div className="flex flex-col gap-1 min-w-0">
            {eyebrow && (
              <span className="font-display text-label-sm tracking-wider text-on-surface-variant uppercase">
                {eyebrow}
              </span>
            )}
            <h2 id="modal-title" className="font-headline text-headline-sm text-primary text-balance">
              {title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="창 닫기"
            className="w-10 h-10 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors duration-state-change shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto px-5 sm:px-6 py-5 sm:py-6 flex-1">{children}</div>
      </div>
    </div>
  );
}
