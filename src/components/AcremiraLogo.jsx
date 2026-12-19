/**
 * Acremira logo: an "A" whose legs are converging field furrows (perspective
 * crop rows meeting at the horizon) with arched crop-row contours and a
 * sprouting leaf at its apex. Wordmark is live text: "Acre" + "mira".
 */
export default function AcremiraLogo({
  variant = 'dark',
  showWordmark = true,
  markClassName = 'h-8 w-8',
  textClassName = 'text-2xl',
  className = '',
}) {
  const isLight = variant === 'light'
  const primary = isLight ? '#FFFFFF' : '#174D35'
  const accent = isLight ? '#74B87A' : '#5B9A61'

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${markClassName}`}
        aria-hidden="true"
        focusable="false"
      >
        {/* Arched crop-row furrows (drawn beneath the "A" rails for clean joins) */}
        <path
          d="M12.2 25.5Q20 22.3 27.8 25.5"
          stroke={accent}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M9.5 31Q20 27.1 30.5 31"
          stroke={accent}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* "A" legs: perspective field rails converging to the horizon */}
        <path
          d="M7.5 35L20 10L32.5 35"
          stroke={primary}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Sprouting leaf at the apex */}
        <path
          d="M20.5 8.1C21.1 4.1 24.7 1.8 29.8 2.1C29.4 6.8 25.8 9.2 20.5 8.1Z"
          fill={accent}
        />
      </svg>
      {showWordmark && (
        <span
          className={`font-sans font-bold tracking-tight leading-none ${textClassName}`}
          style={{ color: primary }}
        >
          Acre<span style={{ color: accent }}>mira</span>
        </span>
      )}
    </span>
  )
}
