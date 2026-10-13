import './Logo.css'

type LogoProps = {
  href?: string
  size?: 'md' | 'lg'
}

// Four rising signal bars with an amber dot lit above the tallest one.
export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden="true" focusable="false">
      <g fill="none" stroke="var(--chalk)" strokeWidth="1.5">
        <rect x="2.75" y="17.75" width="4" height="7.5" rx="1" />
        <rect x="8.75" y="13.75" width="4" height="11.5" rx="1" />
        <rect x="14.75" y="9.75" width="4" height="15.5" rx="1" />
        <rect x="20.75" y="5.75" width="4" height="19.5" rx="1" />
      </g>
      <circle cx="22.75" cy="2.4" r="2.2" fill="var(--signal)" />
    </svg>
  )
}

export function Logo({ href = '#top', size = 'md' }: LogoProps) {
  return (
    <a className={`logo logo--${size}`} href={href} aria-label="Akada home">
      <LogoMark size={size === 'lg' ? 32 : 28} />
      <span className="logo__word">akada</span>
    </a>
  )
}
