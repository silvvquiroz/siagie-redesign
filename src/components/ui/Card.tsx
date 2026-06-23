import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
}

/** White rounded container used across the admin sections. */
function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`rounded-2xl border border-line bg-white ${className}`}>
      {children}
    </div>
  )
}

export default Card
