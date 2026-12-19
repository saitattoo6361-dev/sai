import { useState } from 'react';
import { STUDIO_MEDIA } from '../data/studioData';

interface BrandLogoProps {
  variant?: 'compact' | 'crest' | 'hero';
  className?: string;
}

/**
 * Renders the clean SAI TATOO logo asset natively across white and alabaster
 * sections with mix-blend-multiply and crisp full-bleed framing.
 */
export function BrandLogo({ variant = 'compact', className = '' }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  if (variant === 'hero') {
    return (
      <div className={`inline-flex flex-col items-center ${className}`}>
        {!imgError ? (
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 select-none">
            <img
              src={STUDIO_MEDIA.logo}
              alt="SAI TATOO Studio Official Logo"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain object-center mix-blend-multiply"
            />
          </div>
        ) : (
          <span className="font-display text-5xl font-semibold tracking-[0.12em] text-[#111111]">
            SAI TATOO
          </span>
        )}
      </div>
    );
  }

  if (variant === 'crest') {
    return (
      <div className={`inline-flex flex-col items-center ${className}`}>
        {!imgError ? (
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 select-none">
            <img
              src={STUDIO_MEDIA.logo}
              alt="SAI TATOO Studio Emblem"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain object-center mix-blend-multiply"
            />
          </div>
        ) : (
          <span className="font-display text-4xl font-semibold tracking-[0.16em] text-[#111111]">
            ST
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3.5 shrink-0 ${className}`}>
      {!imgError && (
        <div className="relative w-20 h-20 sm:w-[88px] sm:h-[88px] shrink-0">
          <img
            src={STUDIO_MEDIA.logo}
            alt="SAI TATOO emblem"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain object-center mix-blend-multiply"
          />
        </div>
      )}
      <span className="font-display text-2xl sm:text-[1.65rem] font-semibold tracking-[0.22em] text-[#111111] whitespace-nowrap shrink-0 uppercase">
        SAI TATOO
      </span>
    </div>
  );
}
