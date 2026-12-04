import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'NexGen Marketing',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F193B] via-[#070D24] to-[#040817] p-6 text-center border border-[#38BDF8]/25 ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageIcon className="mb-2 h-6 w-6 text-[#38BDF8]/70" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-[#94A3B8]">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="eager"
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
