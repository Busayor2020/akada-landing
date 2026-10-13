import { useRef, type KeyboardEvent } from 'react'
import './Tabs.css'

type Tab<T extends string> = { id: T; label: string }

type TabsProps<T extends string> = {
  label: string
  tabs: readonly Tab<T>[]
  value: T
  onChange: (id: T) => void
  idPrefix: string
  panelId: string
  className?: string
}

// Each tab's id is `${idPrefix}-${tab.id}`, so the panel can point back to the selected tab.
function tabId(idPrefix: string, id: string) {
  return `${idPrefix}-${id}`
}

// Accessible tablist: arrow keys, Home and End move between tabs and select them.
export function Tabs<T extends string>({ label, tabs, value, onChange, idPrefix, panelId, className }: TabsProps<T>) {
  const tabRefs = useRef<Partial<Record<string, HTMLButtonElement | null>>>({})

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = tabs.length - 1
    let next: number | null = null
    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
    else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = last
    if (next === null) return

    event.preventDefault()
    const tab = tabs[next]
    if (!tab) return
    onChange(tab.id)
    tabRefs.current[tab.id]?.focus()
  }

  return (
    <div role="tablist" aria-label={label} className={['tabs', className].filter(Boolean).join(' ')}>
      {tabs.map((tab, index) => {
        const selected = tab.id === value
        return (
          <button
            key={tab.id}
            ref={(element) => {
              tabRefs.current[tab.id] = element
            }}
            id={tabId(idPrefix, tab.id)}
            type="button"
            role="tab"
            className="tabs__tab"
            aria-selected={selected}
            aria-controls={panelId}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
