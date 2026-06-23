import { Landmark, Lock } from 'lucide-react'
import Card from '../ui/Card'
import { institutionFields } from '../../data/adminData'

function DatosInstitucionCard() {
  return (
    <Card className="p-7">
      <div className="flex flex-wrap items-center gap-2.5 mb-1">
        <Landmark className="w-5 h-5 text-brand" />
        <h2 className="text-[1.25rem] font-semibold text-ink">
          Datos de la institución educativa
        </h2>
        <span className="text-[0.8rem] text-muted-soft">
          · Información registrada en MINEDU
        </span>
        <span className="ml-auto inline-flex items-center gap-1 text-[0.7rem] font-medium text-muted bg-canvas border border-line rounded-full px-2.5 py-1">
          <Lock className="w-3 h-3" />
          Solo lectura
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mt-6">
        {institutionFields.map((field) => (
          <div key={field.id} className={field.colSpan ? 'md:col-span-2' : ''}>
            <label className="block text-[0.875rem] font-medium text-muted mb-1.5">
              {field.label}
            </label>
            <div className="rounded-lg border border-solid border-line-field bg-canvas px-4 py-2.5 text-[0.9rem] text-slate-strong font-medium">
              {field.value}
            </div>
          </div>
        ))}
      </div>

      <p className="text-[0.75rem] text-muted-soft mt-6 flex items-center gap-1.5">
        <Lock className="w-3.5 h-3.5" />
        Datos no editables · provienen de MINEDU.
      </p>
    </Card>
  )
}

export default DatosInstitucionCard
