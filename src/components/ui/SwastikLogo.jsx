import { useId } from "react";

/**
 * Geometric Hindu Swastik emblem crafted in Mahindra Gold (#F59E0B) and Crimson (#E31837).
 */
export default function SwastikLogo({
  size = 40,
  animated = false,
  className = "",
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `swastik-gold-crimson-${uid}`;
  const dotGradId = `swastik-dot-${uid}`;

  const strokeStyle = animated
    ? { strokeDasharray: 100, strokeDashoffset: 100 }
    : undefined;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Swastik Motors Emblem"
      role="img"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="14"
          y1="14"
          x2="86"
          y2="86"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#E31837" />
        </linearGradient>
        <radialGradient id={dotGradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#E31837" />
        </radialGradient>
      </defs>

      {/* Outer metallic gold geometric Swastik strokes */}
      <path
        data-swastik-stroke="true"
        d="M 78 20 L 50 20 L 50 80 L 22 80"
        stroke={`url(#${gradId})`}
        strokeWidth="8.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
        pathLength="100"
        style={strokeStyle}
      />
      <path
        data-swastik-stroke="true"
        d="M 20 22 L 20 50 L 80 50 L 80 78"
        stroke={`url(#${gradId})`}
        strokeWidth="8.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
        pathLength="100"
        style={strokeStyle}
      />

      {/* Crisp crimson inner precision accent */}
      <path
        data-swastik-accent="true"
        d="M 76 20 L 50 20 L 50 80 L 24 80"
        stroke="#E31837"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        strokeOpacity="0.85"
        pathLength="100"
        style={strokeStyle}
      />
      <path
        data-swastik-accent="true"
        d="M 20 24 L 20 50 L 80 50 L 80 76"
        stroke="#E31837"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        strokeOpacity="0.85"
        pathLength="100"
        style={strokeStyle}
      />

      {/* Four sacred Bindu dots */}
      {[
        { cx: 65, cy: 35 },
        { cx: 65, cy: 65 },
        { cx: 35, cy: 65 },
        { cx: 35, cy: 35 },
      ].map((dot, idx) => (
        <circle
          key={idx}
          data-swastik-dot="true"
          cx={dot.cx}
          cy={dot.cy}
          r="4.2"
          fill={`url(#${dotGradId})`}
          style={animated ? { opacity: 0, transformOrigin: "center" } : undefined}
        />
      ))}
    </svg>
  );
}

