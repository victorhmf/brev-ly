import type { InputHTMLAttributes } from 'react'

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string
  label: string
}

export function InputField({ id, label, ...inputProps }: InputFieldProps) {
  return (
    <div className="group flex flex-col gap-2">
      <label
        className="text-xs text-gray-500 group-has-focus:text-blue-base group-has-focus:font-bold"
        htmlFor={id}
      >
        {label}
      </label>
      <input
        id={id}
        type="text"
        className="px-4 border border-gray-300 rounded-lg h-12 text-md text-gray-500 focus:border-blue-base focus:outline-none"
        {...inputProps}
      />
    </div>
  )
}
