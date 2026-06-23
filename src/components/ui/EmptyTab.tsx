import { Construction } from 'lucide-react'
import Card from './Card'

interface EmptyTabProps {
  title: string
}

/** Placeholder shown for tabs that don't have a design yet. */
function EmptyTab({ title }: EmptyTabProps) {
  return (
    <Card className="p-12 flex flex-col items-center justify-center text-center">
      <span className="w-14 h-14 rounded-2xl bg-brand-soft text-brand grid place-items-center mb-4">
        <Construction className="w-7 h-7" />
      </span>
      <h2 className="text-[1.1rem] font-semibold text-ink">{title}</h2>
      <p className="text-[0.875rem] text-muted-soft mt-1.5 max-w-sm">
        Esta sección estará disponible próximamente.
      </p>
    </Card>
  )
}

export default EmptyTab
