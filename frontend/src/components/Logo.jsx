import React from 'react';

export default function Logo({ size = 28, className = '' }) {
  const width = Math.round((size * 233) / 40);

  return (
    <svg
      viewBox="0 0 233 40"
      width={width}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      role="img"
      aria-label="PesaDeals"
      className={`shrink-0 ${className}`}
    >
      <title>PesaDeals</title>
      <g id="logomark">
        <rect width="12" height="12" fill="#FEC147" x="26" />
        <rect width="16" height="16" fill="#F45643" x="38" y="12" />
        <rect width="12" height="12" fill="#F45643" x="26" y="28" />
        <rect width="10" height="10" fill="#207AE6" x="16" y="12" />
        <rect width="8" height="8" fill="#207AE6" x="8" y="22" />
        <rect width="10" height="10" fill="#42C046" x="6" y="2" />
        <rect width="6" height="6" fill="#42C046" y="12" />
      </g>
      <text
        x="66"
        y="30.5"
        fill="#121F37"
        fontFamily="'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif"
        fontSize="26"
        fontWeight="800"
        letterSpacing="-0.5"
      >
        PesaDeals
      </text>
    </svg>
  );
}
