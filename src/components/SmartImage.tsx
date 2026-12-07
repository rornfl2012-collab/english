import { useState } from 'react';

interface SmartImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackVariant?: 'hero' | 'course' | 'avatar';
  avatarTone?: 'navy' | 'sky' | 'indigo';
  fallbackLabel?: string;
  fallbackSubLabel?: string;
}

const AVATAR_TONE_CLASSES: Record<'navy' | 'sky' | 'indigo', string> = {
  navy: 'bg-primary text-on-primary',
  sky: 'bg-surface-container text-primary',
  indigo: 'bg-surface-container-high text-primary',
};

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackVariant = 'course',
  avatarTone = 'sky',
  fallbackLabel,
  fallbackSubLabel,
}: SmartImageProps) {
  const [failed, setFailed] = useState(!src);

  if (failed || !src) {
    if (fallbackVariant === 'avatar') {
      const name = (fallbackLabel || alt || 'G').trim();
      const initials = name.length >= 2 ? name.slice(-2) : name.charAt(0);
      return (
        <div
          role="img"
          aria-label={alt}
          className={`${className} ${AVATAR_TONE_CLASSES[avatarTone]} flex items-center justify-center font-title font-semibold text-label-md tracking-tight select-none`}
        >
          {initials}
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-gradient-to-br from-surface-container via-surface-container-low to-surface-container-high flex flex-col items-center justify-center p-6 text-center text-primary select-none`}
      >
        <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3">
          <svg
            aria-hidden="true"
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            viewBox="0 0 24 24"
          >
            {fallbackVariant === 'hero' ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
              />
            )}
          </svg>
        </div>
        <span className="font-display text-title-md text-primary">
          {fallbackLabel || 'GLOBAL TALK ENGLISH'}
        </span>
        {fallbackSubLabel && (
          <span className="font-body text-label-sm text-on-surface-variant mt-1">
            {fallbackSubLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={fallbackVariant === 'hero' ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
