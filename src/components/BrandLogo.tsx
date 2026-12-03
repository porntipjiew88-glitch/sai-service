import { useState } from 'react';
import { COMPANY_LOGO_URL } from '../data/seed';

interface BrandLogoProps {
  className?: string;
  alt?: string;
}

export function BrandLogo({
  className = 'w-10 h-10 rounded-full object-cover border-2 border-brand-gold shrink-0',
  alt = 'โลโก้บริษัท ไก่นำโชค จำกัด',
}: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        aria-label={alt}
        className={`${className} bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center font-display font-bold text-sm select-none`}
      >
        ไก่
      </div>
    );
  }

  return (
    <img
      src={COMPANY_LOGO_URL}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
