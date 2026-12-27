import React, { useState } from 'react';

export const SautiLumeMark: React.FC<{ className?: string }> = ({
  className = 'w-7 h-7 shrink-0',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* 3 short Lume gold rays */}
    <line x1="16" y1="5" x2="16" y2="8.5" stroke="#E2B04A" strokeWidth="2" strokeLinecap="round" />
    <line x1="8.5" y1="8.5" x2="11" y2="11" stroke="#E2B04A" strokeWidth="2" strokeLinecap="round" />
    <line x1="23.5" y1="8.5" x2="21" y2="11" stroke="#E2B04A" strokeWidth="2" strokeLinecap="round" />
    {/* Lume gold sun */}
    <circle cx="16" cy="18" r="4" fill="#E2B04A" />
    {/* Clay half-circle arc over horizon line */}
    <path
      d="M6.5 22.5 A9.5 9.5 0 0 1 25.5 22.5"
      stroke="#9A4A32"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <line x1="4" y1="22.5" x2="28" y2="22.5" stroke="#9A4A32" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const SautiLumeWordmark: React.FC<{
  className?: string;
  sizeClass?: string;
}> = ({ className = '', sizeClass = 'text-xl' }) => (
  <span
    className={`font-display font-semibold tracking-tight leading-none inline-flex items-baseline ${sizeClass} ${className}`}
  >
    <span className="text-[#2B211D]">FPCSAuti</span>
    <span className="text-[#9A4A32]">Wellness</span>
  </span>
);

interface SafePhotoProps {
  src: string | null | undefined;
  alt: string;
  className?: string;
  roundedClass?: string;
  imgClassName?: string;
}

/**
 * Displays an editorial photo with rounded corners and object-cover framing.
 * If the image is absent or fails to load, renders a soft Rose clay (#F1DFD5)
 * panel of the exact same size instead of a broken image.
 */
export const SafePhoto: React.FC<SafePhotoProps> = ({
  src,
  alt,
  className = 'w-full h-44',
  roundedClass = 'rounded-[22px]',
  imgClassName = 'object-cover object-center',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`${className} ${roundedClass} bg-[#F1DFD5] border border-[#E6D8CC] shrink-0`}
        role="img"
        aria-label={alt}
      />
    );
  }

  return (
    <div
      className={`${className} ${roundedClass} overflow-hidden bg-[#F1DFD5] border border-[#E6D8CC] shrink-0`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full ${imgClassName}`}
      />
    </div>
  );
};
