import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface RetroImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function RetroImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}: RetroImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-indigo-950 via-fuchsia-950 to-cyan-950 text-cyan-200 p-4 text-center ${className}`}
      >
        <Sparkles className="w-8 h-8 opacity-80" aria-hidden="true" />
        {fallbackTitle && (
          <span className="font-display text-sm font-semibold">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
