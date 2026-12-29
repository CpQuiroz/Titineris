import React from 'react';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'brand-mark' }) => (
  <svg
    className={className}
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect x="1" y="1" width="34" height="34" rx="8" fill="var(--color-ink)" />
    <path d="M7 20H29V23H7V20Z" fill="var(--color-paper)" />
    <path d="M7 13H21L26 18H7V13Z" fill="var(--color-accent)" />
    <circle cx="12" cy="25.5" r="2.2" fill="var(--color-paper)" />
    <circle cx="24" cy="25.5" r="2.2" fill="var(--color-paper)" />
  </svg>
);
