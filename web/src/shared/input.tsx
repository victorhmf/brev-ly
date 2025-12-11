import { WarningIcon } from '@phosphor-icons/react'
import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string
  label: string
  error?: string
}

export function Input({ id, label, error, ...inputProps }: InputProps) {
  const hasError = Boolean(error)

  return (
    <div className="group flex flex-col gap-2">
      <label
        className={`text-xs text-gray-500 group-has-focus:text-blue-base group-has-focus:font-bold ${
          hasError ? 'group-has-focus:text-danger' : ''
        }`}
        htmlFor={id}
      >
        {label}
      </label>
      <input
        id={id}
        type="text"
        className={`px-4 border rounded-lg h-12 text-md text-gray-500 focus:outline-none ${
          hasError
            ? 'border-danger focus:border-danger'
            : 'border-gray-300 focus:border-blue-base'
        }`}
        {...inputProps}
      />
      {error && (
        <div className="flex gap-2 items-start">
          <WarningIcon size={16} className="text-danger shrink-0" />
          <span className="text-sm text-gray-500">{error}</span>
        </div>
      )}
    </div>
  )
}
