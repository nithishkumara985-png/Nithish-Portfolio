import { useState } from 'react';
import { Cpu } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function MediaImage({ src, alt, fallbackTitle, className = '' }: MediaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0b1326] via-[#111936] to-[#1a1438] p-6 text-center ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-300">
          <Cpu className="h-6 w-6" aria-hidden="true" />
        </div>
        <span className="font-display text-sm font-semibold text-slate-200">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
