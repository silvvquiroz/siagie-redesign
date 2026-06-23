import type { ReactNode } from 'react'

interface FieldShellProps {
  label: string
  htmlFor?: string
  required?: boolean
  /** Muted label color (used for locked/read-only fields). */
  muted?: boolean
  className?: string
  children: ReactNode
}

/** Label wrapper shared by all form controls. */
export function FieldShell({
  label,
  htmlFor,
  required,
  muted,
  className = '',
  children,
}: FieldShellProps) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className={`block text-[0.875rem] font-medium mb-1.5 ${
          muted ? 'text-muted' : 'text-slate-strong'
        }`}
      >
        {label}
        {required && <span className="text-danger"> *</span>}
      </label>
      {children}
    </div>
  )
}

const inputClass =
  'w-full rounded-lg border border-line-strong bg-white px-4 py-2.5 text-[0.9rem] text-ink placeholder:text-muted-soft focus:outline-hidden focus:border-brand-accent focus:ring-2 focus:ring-brand-soft transition'

interface TextFieldProps {
  label: string
  id?: string
  defaultValue?: string
  placeholder?: string
  required?: boolean
  type?: string
  className?: string
}

export function TextField({
  label,
  id,
  defaultValue,
  placeholder,
  required,
  type = 'text',
  className,
}: TextFieldProps) {
  return (
    <FieldShell label={label} htmlFor={id} required={required} className={className}>
      <input
        id={id}
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className={inputClass}
      />
    </FieldShell>
  )
}

interface SelectFieldProps {
  label: string
  id?: string
  options: string[]
  defaultValue?: string
  required?: boolean
  className?: string
}

export function SelectField({
  label,
  id,
  options,
  defaultValue,
  required,
  className,
}: SelectFieldProps) {
  return (
    <FieldShell label={label} htmlFor={id} required={required} className={className}>
      <div className="relative">
        <select
          id={id}
          defaultValue={defaultValue}
          className={`${inputClass} appearance-none pr-10`}
        >
          {options.map((opt) => (
            <option key={opt}>{opt}</option>
          ))}
        </select>
        <svg
          className="w-4 h-4 text-muted-soft absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </FieldShell>
  )
}

interface ReadOnlyValueProps {
  label: string
  value: string
  locked?: boolean
  className?: string
}

/** Read-only value rendered like a disabled input. */
export function ReadOnlyValue({
  label,
  value,
  locked,
  className,
}: ReadOnlyValueProps) {
  return (
    <FieldShell label={label} muted className={className}>
      <div className="relative">
        <div className="rounded-lg border border-solid border-line-field bg-canvas px-4 py-2.5 pr-10 text-[0.9rem] text-slate-strong font-medium">
          {value}
        </div>
        {locked && (
          <svg
            className="w-4 h-4 text-muted-soft absolute right-3.5 top-1/2 -translate-y-1/2"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        )}
      </div>
    </FieldShell>
  )
}
