import { useState, type CSSProperties, type ReactNode } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  frameClassName?: string;
  loading?: 'lazy' | 'eager';
  objectPosition?: string;
  scale?: number;
  filter?: string;
  fallbackTitle?: string;
  tone?: 'light' | 'dark';
  overlay?: ReactNode;
  cutoutSize?: number;
}

export function SafeImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  frameClassName = '',
  loading = 'lazy',
  objectPosition = '50% 50%',
  scale = 1,
  filter,
  fallbackTitle,
  tone = 'light',
  overlay,
  cutoutSize,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  const outerRadius = cutoutSize ? Math.round(cutoutSize * 2.2) : undefined;
  const innerRadius = outerRadius ? Math.max(outerRadius - 6, 8) : undefined;

  const frameStyle: CSSProperties | undefined = outerRadius
    ? {
        borderTopLeftRadius: `${outerRadius}px`,
        borderBottomRightRadius: `${outerRadius}px`,
        borderTopRightRadius: '12px',
        borderBottomLeftRadius: '12px',
      }
    : undefined;

  const innerStyle: CSSProperties | undefined = innerRadius
    ? {
        borderTopLeftRadius: `${innerRadius}px`,
        borderBottomRightRadius: `${innerRadius}px`,
        borderTopRightRadius: '8px',
        borderBottomLeftRadius: '8px',
      }
    : undefined;

  const toneFrameClass =
    tone === 'dark' ? 'gallery-frame gallery-frame-dark' : 'gallery-frame';

  if (failed) {
    return (
      <div
        style={frameStyle}
        className={`${toneFrameClass} w-full h-full ${frameClassName}`}
      >
        <div
          style={innerStyle}
          className={`gallery-frame-inner w-full h-full flex flex-col items-center justify-center bg-[#F4F2ED] text-center p-6 ${containerClassName}`}
        >
          <Sparkles className="w-6 h-6 text-[#9E7A38] mb-2 opacity-80" aria-hidden="true" />
          <p className="font-display text-lg text-[#111111] tracking-wide">
            {fallbackTitle || 'SAI TATOO'}
          </p>
          <p className="text-xs text-[#59554D] mt-1">Portfolio showcase</p>
        </div>
      </div>
    );
  }

  const style: CSSProperties = {
    objectPosition,
    transform: scale !== 1 ? `scale(${scale})` : undefined,
    transformOrigin: objectPosition,
    filter,
  };

  return (
    <div
      style={frameStyle}
      className={`${toneFrameClass} w-full h-full ${frameClassName}`}
    >
      <div
        style={innerStyle}
        className={`gallery-frame-inner relative overflow-hidden ${
          tone === 'dark' ? 'bg-[#1C1B19]' : 'bg-[#F1EFEA]'
        } ${containerClassName}`}
      >
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          style={style}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${className}`}
        />
        {overlay}
      </div>
    </div>
  );
}
