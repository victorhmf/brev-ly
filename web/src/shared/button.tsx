import type { ButtonHTMLAttributes } from 'react'
import { twMerge } from 'tailwind-merge'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
  children: React.ReactNode
}

export function Button({
  variant = 'primary',
  children,
  className = '',
  disabled,
  ...buttonProps
}: ButtonProps) {
  const baseClasses =
    'flex items-center justify-center px-5 py-0 rounded-lg h-12 text-md font-semibold cursor-pointer transition-colors disabled:opacity-50'

  const variantClasses = {
    primary: 'text-white bg-blue-base hover:bg-blue-dark disabled:bg-blue-base',
    secondary:
      'text-gray-500 bg-gray-200 border border-transparent hover:border-blue-base',
  }

  return (
    <button
      className={twMerge(baseClasses, variantClasses[variant], className)}
      disabled={disabled}
      {...buttonProps}
    >
      {children}
    </button>
  )
}
