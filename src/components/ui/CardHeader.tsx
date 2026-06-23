import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface CardHeaderProps {
  icon: LucideIcon
  title: string
  /** Optional trailing content rendered on the right (badge, count, etc.). */
  trailing?: ReactNode
  /** Optional inline note rendered next to the title. */
  note?: ReactNode
  className?: string
}

/** Icon + title row reused at the top of section cards. */
function CardHeader({
  icon: Icon,
  title,
  trailing,
  note,
  className = '',
}: CardHeaderProps) {
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      <Icon className="w-5 h-5 text-brand" />
      <h2 className="text-[1.25rem] font-semibold text-ink">{title}</h2>
      {note}
      {trailing && <span className="ml-auto">{trailing}</span>}
    </div>
  )
}

export default CardHeader
