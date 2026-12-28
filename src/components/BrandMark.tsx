import { useState } from 'react';

interface BrandMarkProps {
  size?: number;
  logoDataUrl?: string;
  alt?: string;
}

export function BrandMark({
  size = 28,
  logoDataUrl,
  alt = 'Logo PT Bentang Inspira Teknologi',
}: BrandMarkProps) {
  const [imgError, setImgError] = useState(false);

  if (logoDataUrl && !imgError) {
    return (
      <img
        src={logoDataUrl}
        alt={alt}
        style={{ height: size, width: 'auto', maxWidth: size * 3 }}
        onError={() => setImgError(true)}
        className="object-contain shrink-0 rounded-[4px]"
      />
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M16 2L28 9V23L16 30L4 23V9L16 2Z" stroke="#2454FF" strokeWidth="2.5" fill="#DDE1FF" />
      <path d="M16 8L22 11.5V18.5L16 22L10 18.5V11.5L16 8Z" fill="#111B4D" />
    </svg>
  );
}
