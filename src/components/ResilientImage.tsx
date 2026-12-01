import { useState } from 'react';
import { Armchair } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
}

export function ResilientImage({
  src,
  fallbackSrc,
  alt,
  className = '',
}: ResilientImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [triedFallback, setTriedFallback] = useState(false);
  const [failedAll, setFailedAll] = useState(false);

  const handleError = () => {
    if (!triedFallback && fallbackSrc && fallbackSrc !== currentSrc) {
      setTriedFallback(true);
      setCurrentSrc(fallbackSrc);
    } else {
      setFailedAll(true);
    }
  };

  if (failedAll) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container to-surface-variant text-secondary p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Armchair className="w-8 h-8 mb-2 opacity-70" strokeWidth={1.25} />
        <span className="font-label-caps text-[10px] uppercase tracking-[0.2em] text-on-surface-variant max-w-xs">
          RK SOFA · Archival Study
        </span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}
