import React from 'react';
import Image from 'next/image';

interface IcaLogoProps {
  tone?: 'light' | 'dark';
  className?: string;
  priority?: boolean;
}

/**
 * Approved ICA Corp logo rendered directly from the uploaded PNG asset:
 * - `tone="light"` for white/off-white surfaces (`ica-logo-light.png`)
 * - `tone="dark"` for Midnight Navy `#0D121B` surfaces (`ica-logo.png`)
 */
export function IcaLogo({
  tone = 'light',
  className = 'h-9 w-auto',
  priority = false,
}: IcaLogoProps) {
  const src =
    tone === 'dark' ? '/assets/ica-logo.png' : '/assets/ica-logo-light.png';

  return (
    <Image
      src={src}
      alt="ICA Corp"
      width={249}
      height={152}
      priority={priority}
      className={`select-none object-contain ${className}`}
    />
  );
}
