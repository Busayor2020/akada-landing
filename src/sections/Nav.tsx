import { useEffect, useRef, useState } from 'react'
import { Button } from '../components/Button.tsx'
import { CloseIcon, MenuIcon } from '../components/Icon.tsx'
import { Logo } from '../components/Logo.tsx'
import { DEMO_URL } from '../config.ts'
import type { Level } from '../lib/levels.ts'
import './Nav.css'

type NavLink = { href: string; label: string; level?: Level }

const LINKS: NavLink[] = [
  { href: '#how', label: 'How it works' },
  { href: '#levels', label: 'Secondary', level: 'secondary' },
  { href: '#levels', label: 'Tertiary', level: 'tertiary' },
  { href: '#features', label: 'Features' },
  { href: '#faq', label: 'FAQ' },
]

type NavProps = {
  onPickLevel: (level: Level) => void
}

export function Nav({ onPickLevel }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Escape closes the mobile menu and returns focus to the menu button.
  useEffect(() => {
    if (!menuOpen) return
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  function handleLinkClick(link: NavLink) {
    if (link.level) onPickLevel(link.level)
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <nav className="container nav" aria-label="Main">
        <Logo />
        <div className="nav__right">
          <ul className="nav__links">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a className="nav__link" href={link.href} onClick={() => handleLinkClick(link)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          {DEMO_URL && (
            <Button href={DEMO_URL} variant="ghost" size="nav" className="nav__demo">
              Try the demo
            </Button>
          )}
          <Button href="#pilot" size="nav" className="nav__cta">
            Request a pilot
          </Button>
          <button
            ref={toggleRef}
            type="button"
            className="nav__toggle"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" className="mobile-menu" hidden={!menuOpen}>
        <ul>
          {LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href} onClick={() => handleLinkClick(link)}>
                {link.label}
              </a>
            </li>
          ))}
          {DEMO_URL && (
            <li>
              <a href={DEMO_URL}>Try the demo</a>
            </li>
          )}
        </ul>
      </div>
    </header>
  )
}
