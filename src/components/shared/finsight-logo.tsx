import { useId } from 'react'

interface FinSightLogoProps {
  className?: string
}

/** FinSight mark: rising bars with a trend line ending in an "insight" point. */
export const FinSightLogo = ({ className = 'h-8 w-8' }: FinSightLogoProps) => {
  const gradientId = useId()
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role="img"
      aria-label="FinSight logo"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1="0"
          x2="64"
          y2="64"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#14B8A6" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${gradientId})`} />
      <rect x="13" y="35" width="9" height="16" rx="3" fill="#fff" fillOpacity="0.55" />
      <rect x="27.5" y="28" width="9" height="23" rx="3" fill="#fff" fillOpacity="0.75" />
      <rect x="42" y="21" width="9" height="30" rx="3" fill="#fff" />
      <path
        d="M15 26 L32 18 L46.5 11"
        stroke="#fff"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="46.5" cy="11" r="4" fill="#fff" />
      <circle cx="46.5" cy="11" r="1.6" fill="#14B8A6" />
    </svg>
  )
}
