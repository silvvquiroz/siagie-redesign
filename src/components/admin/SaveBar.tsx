import { Save, History } from 'lucide-react'
import Card from '../ui/Card'
import { lastUpdated } from '../../data/adminData'

interface SaveBarProps {
  onSave?: () => void
  onCancel?: () => void
}

function SaveBar({ onSave, onCancel }: SaveBarProps) {
  return (
    <Card className="p-6 flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onSave}
          className="flex items-center gap-2 rounded-lg bg-brand hover:bg-brand-dark text-white text-[0.875rem] font-semibold px-6 py-3 transition shadow-sm"
        >
          <Save className="w-[18px] h-[18px]" />
          Guardar cambios
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-line-strong text-slate text-[0.875rem] font-medium px-6 py-3 hover:border-danger hover:text-danger transition"
        >
          Cancelar
        </button>
      </div>
      <p className="sm:ml-auto text-[0.78rem] text-muted-soft flex items-center gap-1.5">
        <History className="w-3.5 h-3.5" />
        {lastUpdated}
      </p>
    </Card>
  )
}

export default SaveBar
