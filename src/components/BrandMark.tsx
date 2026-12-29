import React from 'react';
import { asset } from '../utils/assets';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'brand-mark' }) => (
  <img
    src={asset('/itineris-logo-brand.webp')}
    alt=""
    width={36}
    height={36}
    decoding="async"
    className={className}
    aria-hidden="true"
  />
);
