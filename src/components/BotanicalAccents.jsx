import React from "react";

/**
 * BotanicalAccents.jsx
 *
 * Meticulously crafted botanical vector accents inspired by the Awakened logo:
 * - Sweeping golden laurel/olive branch arch
 * - Symmetrical horizontal branch divider for section headers & cards
 * - Corner branch flourishes for luxury cards & frames
 * - Delicate inline branch sprigs for labels & badges
 * - Fluid earth & water waves from the logo base
 *
 * Designed for earthy, luxurious wellness & retreat aesthetics.
 */

// Unique ID counter to avoid SVG gradient collisions across instances
let gradientCounter = 0;

export function LogoBranch({
  size = 120,
  width,
  height,
  color = "var(--brand-gold)",
  gradient = true,
  flip = false,
  className = "",
  style = {},
  opacity = 1,
}) {
  const w = width || size;
  const h = height || (width ? width * 1.5 : size * 1.5);
  const gradId = React.useId ? React.useId().replace(/:/g, "") : `branch-grad-${++gradientCounter}`;

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 160 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{
        display: "inline-block",
        transform: flip ? "scaleX(-1)" : undefined,
        transformOrigin: "center center",
        opacity,
        ...style,
      }}
      aria-hidden="true"
    >
      <defs>
        {gradient ? (
          <linearGradient id={gradId} x1="30%" y1="100%" x2="90%" y2="0%">
            <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.75" />
            <stop offset="35%" stopColor="#DFC07A" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#8FB896" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#5C8A62" stopOpacity="0.9" />
          </linearGradient>
        ) : null}
      </defs>

      {/* Main Arching Stem */}
      <path
        d="M 140 230 C 105 215 50 180 32 125 C 20 85 32 45 68 12"
        stroke={gradient ? `url(#${gradId})` : color}
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Lower leaves group */}
      {/* Leaf 1 (bottom outer) */}
      <path
        d="M 125 218 C 98 226 76 216 72 208 C 76 198 100 200 125 218 Z"
        fill={gradient ? `url(#${gradId})` : color}
      />
      {/* Leaf 2 (bottom inner) */}
      <path
        d="M 112 205 C 102 188 116 172 124 168 C 130 178 125 198 112 205 Z"
        fill={gradient ? `url(#${gradId})` : color}
      />

      {/* Leaf 3 (lower-mid outer) */}
      <path
        d="M 78 180 C 48 186 28 174 22 165 C 30 156 56 160 78 180 Z"
        fill={gradient ? `url(#${gradId})` : color}
      />
      {/* Leaf 4 (lower-mid inner) */}
      <path
        d="M 68 165 C 64 145 80 130 90 126 C 94 138 86 156 68 165 Z"
        fill={gradient ? `url(#${gradId})` : color}
      />

      {/* Mid Leaves */}
      {/* Leaf 5 (mid outer prominent) */}
      <path
        d="M 44 135 C 14 136 -2 118 -2 108 C 8 100 32 112 44 135 Z"
        fill={gradient ? `url(#${gradId})` : color}
      />
      {/* Leaf 6 (mid inner) */}
      <path
        d="M 38 120 C 38 98 56 84 66 82 C 70 94 60 112 38 120 Z"
        fill={gradient ? `url(#${gradId})` : color}
      />

      {/* Upper-mid Leaves */}
      {/* Leaf 7 (upper outer) */}
      <path
        d="M 28 85 C 8 78 0 58 4 48 C 16 48 30 66 28 85 Z"
        fill={gradient ? `url(#${gradId})` : color}
      />
      {/* Leaf 8 (upper inner) */}
      <path
        d="M 34 72 C 40 52 60 40 70 40 C 72 52 58 68 34 72 Z"
        fill={gradient ? `url(#${gradId})` : color}
      />

      {/* Top Leaves */}
      {/* Leaf 9 (near tip outer) */}
      <path
        d="M 42 42 C 28 28 28 14 34 6 C 46 8 52 24 42 42 Z"
        fill={gradient ? `url(#${gradId})` : color}
      />
      {/* Leaf 10 (apex terminal leaf) */}
      <path
        d="M 68 12 C 70 -2 82 -4 86 2 C 86 12 78 20 68 12 Z"
        fill={gradient ? `url(#${gradId})` : color}
      />

      {/* Delicate golden nodes / berries */}
      <circle cx="120" cy="214" r="2.4" fill="#DFC07A" />
      <circle cx="75" cy="176" r="2.2" fill="#DFC07A" />
      <circle cx="42" cy="130" r="2.2" fill="#DFC07A" />
      <circle cx="31" cy="79" r="2" fill="#DFC07A" />
      <circle cx="48" cy="36" r="1.8" fill="#DFC07A" />

      {/* Subtle star accent near apex */}
      <path
        d="M 88 18 L 89.5 23 L 94.5 24.5 L 89.5 26 L 88 31 L 86.5 26 L 81.5 24.5 L 86.5 23 Z"
        fill="#DFC07A"
        opacity="0.85"
      />
    </svg>
  );
}

/**
 * Symmetrical horizontal branch divider for luxurious section titles,
 * testimonials, and card separators.
 */
export function BranchDivider({
  width = "100%",
  maxWidth = 340,
  color = "var(--brand-gold)",
  className = "",
  style = {},
  withGlow = false,
}) {
  return (
    <div
      className={`flex items-center justify-center my-4 ${className}`}
      style={{ width, maxWidth, margin: "16px auto", ...style }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
        style={{
          filter: withGlow ? "drop-shadow(0 0 6px rgba(201,168,76,0.35))" : undefined,
        }}
      >
        <defs>
          <linearGradient id="div-branch-left" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.05" />
            <stop offset="60%" stopColor="#C9A84C" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#DFC07A" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="div-branch-right" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#DFC07A" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#C9A84C" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#C9A84C" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Left Branch */}
        <path
          d="M 18 14 C 60 14 100 13.5 152 14"
          stroke="url(#div-branch-left)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Left Leaves */}
        <path d="M 60 14 C 68 8 82 8 88 13 C 80 15 68 16 60 14 Z" fill="#C9A84C" opacity="0.75" />
        <path d="M 72 14 C 80 20 94 20 100 15 C 92 13 80 12 72 14 Z" fill="#8FB896" opacity="0.8" />
        <path d="M 104 14 C 112 7 128 7 134 13 C 124 15 112 16 104 14 Z" fill="#DFC07A" opacity="0.85" />
        <path d="M 118 14 C 126 21 142 21 146 15 C 138 13 126 12 118 14 Z" fill="#8FB896" opacity="0.85" />

        {/* Center Emblem: Radiant Seed / Star */}
        <circle cx="160" cy="14" r="3.2" fill="#DFC07A" />
        <circle cx="160" cy="14" r="6" stroke="#C9A84C" strokeWidth="0.8" opacity="0.6" />
        <path
          d="M 160 5 L 161.8 11.2 L 168 14 L 161.8 16.8 L 160 23 L 158.2 16.8 L 152 14 L 158.2 11.2 Z"
          fill="#DFC07A"
          opacity="0.9"
        />

        {/* Right Branch */}
        <path
          d="M 168 14 C 220 13.5 260 14 302 14"
          stroke="url(#div-branch-right)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Right Leaves */}
        <path d="M 216 14 C 208 7 192 7 186 13 C 196 15 208 16 216 14 Z" fill="#DFC07A" opacity="0.85" />
        <path d="M 202 14 C 194 21 178 21 174 15 C 182 13 194 12 202 14 Z" fill="#8FB896" opacity="0.85" />
        <path d="M 260 14 C 252 8 238 8 232 13 C 240 15 252 16 260 14 Z" fill="#C9A84C" opacity="0.75" />
        <path d="M 248 14 C 240 20 226 20 220 15 C 228 13 240 12 248 14 Z" fill="#8FB896" opacity="0.8" />
      </svg>
    </div>
  );
}

/**
 * BranchSprig: A small, fine 3-5 leaf sprig for inline badges, tags, and buttons.
 */
export function BranchSprig({
  size = 20,
  color = "var(--brand-gold)",
  className = "",
  style = {},
  variant = "olive", // 'olive' | 'flourish' | 'wreath'
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{
        display: "inline-block",
        verticalAlign: "middle",
        flexShrink: 0,
        ...style,
      }}
      aria-hidden="true"
    >
      <path
        d="M 3 21 C 8 18 13 13 19 5"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M 7 17 C 5 12 8 9 11 10 C 11 13 9 16 7 17 Z"
        fill={color}
        opacity="0.85"
      />
      <path
        d="M 12 13 C 14 9 18 8 19 11 C 17 13 14 14 12 13 Z"
        fill={color}
        opacity="0.95"
      />
      <path
        d="M 15 9 C 14 5 17 3 20 4 C 20 7 18 9 15 9 Z"
        fill={color}
        opacity="0.9"
      />
      <circle cx="11" cy="14" r="1.1" fill={color} />
      <circle cx="15.5" cy="9.5" r="1.1" fill={color} />
    </svg>
  );
}

/**
 * BranchCorner: Luxurious corner vignette branch for framing cards, testimonials,
 * hero corners, and retreat packages.
 */
export function BranchCorner({
  size = 90,
  position = "top-left", // 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  color = "var(--brand-gold)",
  className = "",
  style = {},
  opacity = 0.25,
}) {
  const transforms = {
    "top-left": "none",
    "top-right": "scaleX(-1)",
    "bottom-left": "scaleY(-1)",
    "bottom-right": "scale(-1, -1)",
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{
        transform: transforms[position] || "none",
        opacity,
        pointerEvents: "none",
        ...style,
      }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`corner-grad-${position}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#8FB896" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      {/* Corner arc */}
      <path
        d="M 6 88 C 6 42 42 6 88 6"
        stroke={`url(#corner-grad-${position})`}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Outer corner leaf pairs */}
      <path d="M 12 60 C 2 54 2 40 10 38 C 14 44 14 54 12 60 Z" fill={color} opacity="0.8" />
      <path d="M 24 44 C 18 34 22 22 30 22 C 32 30 28 40 24 44 Z" fill={color} opacity="0.9" />
      <path d="M 44 24 C 34 18 22 22 22 30 C 30 32 40 28 44 24 Z" fill={color} opacity="0.9" />
      <path d="M 60 12 C 54 2 40 2 38 10 C 44 14 54 14 60 12 Z" fill={color} opacity="0.8" />

      {/* Decorative stars */}
      <circle cx="8" cy="8" r="1.8" fill={color} />
      <path d="M 20 8 L 21 11 L 24 12 L 21 13 L 20 16 L 19 13 L 16 12 L 19 11 Z" fill={color} opacity="0.7" />
    </svg>
  );
}

/**
 * EarthWave: The 3 flowing fluid waves from the base of the Awakened logo,
 * representing grounding earth, sea tides, and restorative flow.
 */
export function EarthWave({
  width = "100%",
  height = 40,
  color = "var(--brand-gold)",
  className = "",
  style = {},
  opacity = 0.35,
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 400 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ opacity, ...style }}
      aria-hidden="true"
    >
      <path
        d="M 10 36 C 80 44 140 28 200 32 C 260 36 320 44 390 34"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M 30 26 C 90 32 150 18 200 22 C 250 26 310 34 370 24"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M 60 16 C 110 20 160 10 200 14 C 240 18 290 24 340 14"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}
