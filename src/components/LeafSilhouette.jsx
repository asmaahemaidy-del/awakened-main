import React from "react";

/**
 * LeafSilhouette.jsx
 *
 * Rich botanical silhouette and branch component inspired by the Awakened logo.
 * Supports:
 * - Ambient large backdrop branches (for retreats, heroes, section watermarks)
 * - Small inline branch sprigs (for badges, cards, buttons)
 * - Classic leaf variants (1, 2, 3) for backwards compatibility
 * - Rich logo branch, olive, and ginkgo botanical variants
 */

let leafCounter = 0;

export function LeafSilhouette({
  size = 28,
  variant = 1,
  color,
  className = "",
  style = {},
  withRings,
}) {
  const gradientId = `leaf-grad-${variant}-${Math.round(size)}-${++leafCounter}`;
  const isAmbient = typeof size === "number" ? size >= 100 : false;
  const showRings = withRings !== undefined ? withRings : isAmbient;

  const isBranchVariant =
    variant === "ginkgo" ||
    variant === "branch" ||
    variant === "olive" ||
    variant === "logo" ||
    variant === "laurel" ||
    isAmbient;

  // For ambient or branch variants, render the exquisite Awakened logo laurel branch
  if (isBranchVariant) {
    const strokeColor = color || `url(#${gradientId})`;
    const fillColor = color || `url(#${gradientId})`;

    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        style={{
          display: "inline-block",
          verticalAlign: "middle",
          flexShrink: 0,
          overflow: "visible",
          ...style,
        }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="20%" y1="90%" x2="80%" y2="10%">
            <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#8FB896" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3D6B44" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {showRings && (
          <>
            <ellipse
              cx="100"
              cy="120"
              rx="76"
              ry="88"
              transform="rotate(-15 100 120)"
              stroke="#C9A84C"
              strokeWidth="0.8"
              fill="none"
              opacity="0.16"
            />
            <ellipse
              cx="100"
              cy="120"
              rx="60"
              ry="72"
              transform="rotate(10 100 120)"
              stroke="#8FB896"
              strokeWidth="0.5"
              strokeDasharray="4 4"
              fill="none"
              opacity="0.12"
            />
          </>
        )}

        {/* Graceful Arching Central Stem */}
        <path
          d="M 160 226 C 120 210 58 172 38 118 C 24 80 40 40 76 14"
          stroke={strokeColor}
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Alternating Logo Laurel Leaves */}
        {/* Leaf 1 (Lower Outer) */}
        <path
          d="M 144 214 C 114 222 90 210 85 200 C 90 190 116 194 144 214 Z"
          fill={fillColor}
        />
        {/* Leaf 2 (Lower Inner) */}
        <path
          d="M 130 198 C 120 180 136 162 146 158 C 152 170 146 190 130 198 Z"
          fill={fillColor}
        />

        {/* Leaf 3 (Lower Mid Outer) */}
        <path
          d="M 92 174 C 58 180 34 168 28 158 C 38 148 68 152 92 174 Z"
          fill={fillColor}
        />
        {/* Leaf 4 (Lower Mid Inner) */}
        <path
          d="M 80 156 C 76 134 94 118 106 114 C 110 128 100 146 80 156 Z"
          fill={fillColor}
        />

        {/* Leaf 5 (Mid Outer Prominent) */}
        <path
          d="M 52 126 C 18 126 -1 106 0 94 C 12 86 40 100 52 126 Z"
          fill={fillColor}
        />
        {/* Leaf 6 (Mid Inner) */}
        <path
          d="M 46 110 C 46 86 66 70 78 68 C 82 82 72 102 46 110 Z"
          fill={fillColor}
        />

        {/* Leaf 7 (Upper Outer) */}
        <path
          d="M 34 76 C 12 68 2 46 6 34 C 20 34 36 54 34 76 Z"
          fill={fillColor}
        />
        {/* Leaf 8 (Upper Inner) */}
        <path
          d="M 42 62 C 48 40 70 28 82 28 C 84 42 68 58 42 62 Z"
          fill={fillColor}
        />

        {/* Leaf 9 (Near Apex Outer) */}
        <path
          d="M 52 32 C 36 16 36 2 44 -6 C 56 -4 64 12 52 32 Z"
          fill={fillColor}
        />
        {/* Leaf 10 (Terminal Apex Leaf) */}
        <path
          d="M 76 14 C 78 -2 92 -4 96 2 C 96 14 88 22 76 14 Z"
          fill={fillColor}
        />

        {/* Golden Berries / Node Dots */}
        <circle cx="138" cy="210" r="3" fill="#DFC07A" />
        <circle cx="88" cy="170" r="2.6" fill="#DFC07A" />
        <circle cx="50" cy="122" r="2.6" fill="#DFC07A" />
        <circle cx="36" cy="70" r="2.2" fill="#DFC07A" />
        <circle cx="56" cy="26" r="2" fill="#DFC07A" />

        {/* Starlight Sparkle Near Apex */}
        <path
          d="M 98 18 L 100 23 L 105 24.5 L 100 26 L 98 31 L 96 26 L 91 24.5 L 96 23 Z"
          fill="#DFC07A"
          opacity="0.8"
        />
      </svg>
    );
  }

  // Classic leaf silhouette variants (for simple shapes)
  const paths = {
    1: "M12 2C12 2 4 8 4 15C4 19.4183 7.58172 23 12 23C16.4183 23 20 19.4183 20 15C20 8 12 2 12 2Z",
    2: "M19.5 4.5C14.5 4 6 8.5 4.5 17C6 19 9 20 12 19.5C18 18.5 20 10.5 19.5 4.5Z",
    3: "M5 19C7 19.5 16 19 19.5 7C17 4.5 9 6 6 12C4.5 15 4.5 17.5 5 19Z",
  };

  const pathD = paths[variant] || paths[1];
  const fillValue = color ? color : `url(#${gradientId})`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0, ...style }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#8DAF8A" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#3D5C42" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {showRings && (
        <ellipse
          cx="12"
          cy="13"
          rx="8"
          ry="9"
          transform="rotate(-12 12 13)"
          stroke="#C9A84C"
          strokeWidth="0.4"
          fill="none"
          opacity="0.22"
        />
      )}

      <path d={pathD} fill={fillValue} />
    </svg>
  );
}
