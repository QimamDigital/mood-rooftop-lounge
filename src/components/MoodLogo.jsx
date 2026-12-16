import React from 'react';

export default function MoodLogo({ compact = false }) {
  const height = compact ? 42 : 52;
  const width = compact ? 116 : 144;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 210 78"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mood-brand-svg"
      aria-label="THE MOOD Rooftop Lounge"
      role="img"
    >
      <defs>
        <linearGradient id="moodGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F6DC9B" />
          <stop offset="45%" stopColor="#D99B4E" />
          <stop offset="78%" stopColor="#F0C988" />
          <stop offset="100%" stopColor="#B87A2E" />
        </linearGradient>
      </defs>

      {/* Outlined "THE" top-left matching official poster logo */}
      <text
        x="4"
        y="18"
        fill="none"
        stroke="url(#moodGold)"
        strokeWidth="1.2"
        fontFamily="'Oswald', 'Plus Jakarta Sans', sans-serif"
        fontSize="16"
        fontWeight="500"
        letterSpacing="3.5"
      >
        THE
      </text>

      {/* Architectural top-right & right-side gold line frame */}
      <path
        d="M52 12.5 H203 V57.5 H195"
        stroke="url(#moodGold)"
        strokeWidth="1.5"
        strokeLinecap="square"
      />

      {/* Condensed metallic gold "MOOD" wordmark */}
      <text
        x="100"
        y="55"
        textAnchor="middle"
        fill="url(#moodGold)"
        fontFamily="'Oswald', 'Arial Narrow', sans-serif"
        fontSize="43"
        fontWeight="600"
        letterSpacing="12"
      >
        MOOD
      </text>

      {/* Subtle spaced "ROOFTOP LOUNGE" subtitle */}
      <text
        x="102"
        y="73"
        textAnchor="middle"
        fill="#D99B4E"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="9.2"
        fontWeight="500"
        letterSpacing="5.2"
      >
        ROOFTOP LOUNGE
      </text>
    </svg>
  );
}
