import { Check, Clock } from 'lucide-react'

type StatusVariant = 'success' | 'warning'

interface StatusBadgeProps {
  variant: StatusVariant
  label: string
}

const styles: Record<StatusVariant, string> = {
  success: 'text-[#2e7d32] bg-[#e8f8ea] border-[#bfe0c2]',
  warning: 'text-warn bg-[#fdf6e7] border-[#ecd9a8]',
}

/** Pill status indicator for table rows. */
function StatusBadge({ variant, label }: StatusBadgeProps) {
  const Icon = variant === 'success' ? Check : Clock
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[0.75rem] font-semibold border rounded-full px-2.5 py-1 ${styles[variant]}`}
    >
      <Icon className="w-3.5 h-3.5" />
      {label}
    </span>
  )
}

export default StatusBadge
