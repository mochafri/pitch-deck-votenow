import { useState } from 'react';
import { MonitorSmartphone } from 'lucide-react';

interface PitchImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function PitchImage({ src, alt, className = '', fallbackLabel }: PitchImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-accent-cobalt-soft via-light-surface-container-low to-accent-amber-soft text-light-primary p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-md border-2 border-light-primary bg-light-surface-container-lowest flex items-center justify-center card-offset-sm">
          <MonitorSmartphone className="w-6 h-6 text-light-secondary" aria-hidden="true" />
        </div>
        <div className="max-w-xs">
          <p className="font-label text-sm font-bold text-light-primary">
            {fallbackLabel || 'Ilustrasi Infrastruktur Pilkades Digital'}
          </p>
          <p className="text-xs text-light-on-surface-variant mt-1 leading-relaxed">{alt}</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
