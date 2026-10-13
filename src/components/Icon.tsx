// Inline SVG icons. All are decorative (aria-hidden) and take their colour from currentColor.

type IconProps = {
  size?: number
  className?: string
}

type StrokeIconProps = IconProps & {
  d: string
  strokeWidth?: number
  viewBox?: string
}

export function StrokeIcon({ d, size = 24, strokeWidth = 1.8, viewBox = '0 0 24 24', className }: StrokeIconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox={viewBox} aria-hidden="true" focusable="false">
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function CheckIcon({ size = 16, className }: IconProps) {
  return <StrokeIcon d="M3 8.5l3 3 7-7" viewBox="0 0 16 16" strokeWidth={2} size={size} className={className} />
}

export function ChevronIcon({ size = 20, className }: IconProps) {
  return <StrokeIcon d="M5 7.5l5 5 5-5" viewBox="0 0 20 20" strokeWidth={2} size={size} className={className} />
}

export function MenuIcon({ size = 20, className }: IconProps) {
  return <StrokeIcon d="M3 5h14M3 10h14M3 15h14" viewBox="0 0 20 20" strokeWidth={2} size={size} className={className} />
}

export function CloseIcon({ size = 20, className }: IconProps) {
  return <StrokeIcon d="M5 5l10 10M15 5L5 15" viewBox="0 0 20 20" strokeWidth={2} size={size} className={className} />
}

export function WhatsAppIcon({ size = 20, className }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path
        d="M10 2.5a7.5 7.5 0 0 0-6.4 11.4L2.5 17.5l3.7-1.1A7.5 7.5 0 1 0 10 2.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M7.3 7.2c.2 1.9 1.6 3.7 3.6 4.6l1-.9 1.5.7c-.2 1-1 1.6-2 1.5-2.8-.3-5-2.6-5.2-5.4-.1-1 .5-1.8 1.5-2l.7 1.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function WifiIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="14" viewBox="0 0 14 12" aria-hidden="true" focusable="false">
      <path
        d="M1 4.2a8.5 8.5 0 0 1 12 0M3.2 6.5a5.4 5.4 0 0 1 7.6 0M5.4 8.8a2.3 2.3 0 0 1 3.2 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="7" cy="10.6" r="1" fill="currentColor" />
    </svg>
  )
}

export function CloudIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="14" viewBox="0 0 18 14" aria-hidden="true" focusable="false">
      <path
        d="M5 12.5h8.5a3.5 3.5 0 0 0 .3-7A5 5 0 0 0 4.2 6.3 3.1 3.1 0 0 0 5 12.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="2 2"
      />
    </svg>
  )
}
