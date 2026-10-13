import { useState, type ReactNode } from 'react'
import { ChevronIcon } from './Icon.tsx'
import './Accordion.css'

type AccordionItem = {
  question: string
  answer: ReactNode
}

type AccordionProps = {
  items: readonly AccordionItem[]
  idPrefix: string
  /** Index of the item open on load, or -1 for none. */
  defaultOpen?: number
  className?: string
}

// One item open at a time. Each question is a button that controls its answer region.
export function Accordion({ items, idPrefix, defaultOpen = 0, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState(defaultOpen)

  return (
    <div className={['accordion', className].filter(Boolean).join(' ')}>
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const buttonId = `${idPrefix}-question-${index}`
        const panelId = `${idPrefix}-answer-${index}`
        return (
          <div className="accordion__item" key={item.question}>
            <h3 className="accordion__heading">
              <button
                id={buttonId}
                type="button"
                className="accordion__button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
              >
                <span>{item.question}</span>
                <ChevronIcon className="accordion__chevron" />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} className="accordion__panel" hidden={!isOpen}>
              <p>{item.answer}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
