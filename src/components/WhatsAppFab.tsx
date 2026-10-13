import { useEffect, useState } from 'react'
import { WHATSAPP_URL } from '../config.ts'
import { WhatsAppIcon } from './Icon.tsx'
import './WhatsAppFab.css'

// Floating WhatsApp button for mobile. Appears once the hero has scrolled out of view.
export function WhatsAppFab({ watchId = 'top' }: { watchId?: string }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById(watchId)
    if (!hero || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setVisible(!entry.isIntersecting)
    })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [watchId])

  if (!visible) return null

  return (
    <a className="whatsapp-fab" href={WHATSAPP_URL} aria-label="Chat on WhatsApp">
      <WhatsAppIcon size={26} />
    </a>
  )
}
