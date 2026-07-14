import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: number;
}

export default function BrandLogo({ className = '', size = 32 }: BrandLogoProps) {
  return (
    <svg 
      viewBox="0 0 100 80" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      className={`select-none transition-all ${className}`}
    >
      {/* 1. L-Shape (Black / Light-responsive) */}
      <path 
        d="M 15 15 L 24 24 L 24 56 L 48 56 L 57 65 L 15 65 Z" 
        fill="currentColor" 
        className="text-slate-950 dark:text-white"
      />

      {/* 2. Top-Left Diagonal Arm of X (Cyan) */}
      <path 
        d="M 28 24 L 44 24 L 59 39 L 43 39 Z" 
        fill="#0bd3f1"
        className="fill-[#0bd3f1]"
      />

      {/* 3. Bottom-Right Diagonal Arm of X (Black / Light-responsive) */}
      <path 
        d="M 53 49 L 69 49 L 85 65 L 69 65 Z" 
        fill="currentColor" 
        className="text-slate-950 dark:text-white"
      />

      {/* 4. Elegant Dynamic Swoosh of X (Cyan) */}
      <path 
        d="M 34 56 C 47 45, 62 33, 82 25 C 65 35, 50 48, 44 56 Z" 
        fill="#0bd3f1"
        className="fill-[#0bd3f1]"
      />
    </svg>
  );
}
