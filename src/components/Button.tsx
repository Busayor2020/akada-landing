import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import './Button.css'

type Variant = 'primary' | 'secondary' | 'ghost' | 'light' | 'outline-light'

type CommonProps = {
  variant?: Variant
  size?: 'md' | 'nav'
  block?: boolean
  className?: string
  children: ReactNode
}

type LinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & { href: string }

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & { href?: never }

export type ButtonProps = LinkProps | NativeButtonProps

function buttonClass({ variant = 'primary', size = 'md', block = false, className }: CommonProps) {
  return ['btn', `btn--${variant}`, size === 'nav' && 'btn--nav', block && 'btn--block', className]
    .filter(Boolean)
    .join(' ')
}

// Renders a link when given an href, otherwise a button.
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant, size, block, className, children, ...rest } = props
    return (
      <a className={buttonClass({ variant, size, block, className, children })} {...rest}>
        {children}
      </a>
    )
  }

  const { variant, size, block, className, children, type = 'button', ...rest } = props
  return (
    <button className={buttonClass({ variant, size, block, className, children })} type={type} {...rest}>
      {children}
    </button>
  )
}
