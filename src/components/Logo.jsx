import React from 'react';

export function HurmoLogo({ subtitle }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hurmoGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFCC00" />
            <stop offset="55%" stopColor="#FF7A00" />
            <stop offset="100%" stopColor="#E13D00" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="14" fill="url(#hurmoGrad)" />
        {/* Persimmon leaf */}
        <path
          d="M24 10C26.5 7 31 7 33 9.5C30 12 26.5 12.5 24 11.5C21.5 12.5 18 12 15 9.5C17 7 21.5 7 24 10Z"
          fill="#14532D"
        />
        {/* Persimmon silhouette + H monogram */}
        <path
          d="M24 13C16.8 13 12 17.8 12 25C12 32.5 17.5 38 24 38C30.5 38 36 32.5 36 25C36 17.8 31.2 13 24 13Z"
          fill="#FFFBEB"
          fillOpacity="0.96"
        />
        <path
          d="M19 20V31M29 20V31M19 25.5H29"
          stroke="#E13D00"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
      <div className="logo-wordmark">
        <span className="logo-title">
          Hurmo <span>market</span>
        </span>
        {subtitle && <span className="logo-sub">{subtitle}</span>}
      </div>
    </div>
  );
}
