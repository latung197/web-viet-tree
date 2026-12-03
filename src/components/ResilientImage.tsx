import {useState} from 'react';
import {GitFork} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-video',
  loading = 'lazy',
  fallbackTitle = 'VietTree Gia Phả',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 border border-[#E4DFD3] bg-gradient-to-br from-[#F2EFE7] via-[#FAF8F3] to-[#EBE6DF] p-6 text-center ${aspectClass} ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B93822]/25 bg-white text-[#B93822]">
          <GitFork className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="font-display text-base font-medium text-[#1A1815]">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
