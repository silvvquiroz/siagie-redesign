import { Info, Download, Table2, CheckCheck } from 'lucide-react'
import Card from '../ui/Card'
import HelpPanel from '../ui/HelpPanel'
import { SelectField } from '../ui/FormField'
import {
  disenoCurricularOptions,
  periodoOptions,
  gradoOptions,
  seccionOptions,
} from '../../data/calificacionesData'

function StepBadge({
  step,
  active,
  label,
  caption,
}: {
  step: number
  active: boolean
  label: string
  caption: string
}) {
  return (
    <div className="flex items-center gap-3 shrink-0">
      <span
        className={
          active
            ? 'w-8 h-8 rounded-full bg-brand text-white grid place-items-center text-[0.85rem] font-bold ring-4 ring-brand-soft'
            : 'w-8 h-8 rounded-full bg-canvas border border-line-strong text-muted-soft grid place-items-center text-[0.85rem] font-bold'
        }
      >
        {step}
      </span>
      <div>
        <p
          className={`text-[0.65rem] uppercase tracking-[0.06em] font-semibold leading-none mb-0.5 ${
            active ? 'text-brand' : 'text-[#bcc4c0]'
          }`}
        >
          {caption}
        </p>
        <p
          className={`text-[0.9rem] leading-tight ${
            active ? 'font-semibold text-ink' : 'font-medium text-muted-soft'
          }`}
        >
          {label}
        </p>
      </div>
    </div>
  )
}

function SubirCalificaciones() {
  return (
    <div className="max-w-[1040px] space-y-6">
      <HelpPanel title="¿Cómo subir calificaciones?">
        <p>
          Selecciona el diseño curricular, el período de evaluación, el grado y la
          sección, luego descarga la plantilla Excel. Completa{' '}
          <span className="font-semibold">únicamente las columnas de calificación</span>{' '}
          sin alterar la estructura del archivo y vuelve a subirlo para procesar las
          notas.
        </p>
      </HelpPanel>

      <Card className="p-7">
        {/* Step indicator */}
        <div className="flex items-center gap-4 pb-6 mb-6 border-b border-line">
          <StepBadge
            step={1}
            active
            caption="Paso 1 · Actual"
            label="Seleccionar criterios y descargar plantilla"
          />
          <div className="flex-1 h-px bg-line-strong min-w-[24px]" />
          <StepBadge
            step={2}
            active={false}
            caption="Paso 2"
            label="Completar y subir Excel"
          />
        </div>

        {/* Step 1 */}
        <p className="text-[0.72rem] font-semibold tracking-[0.07em] text-muted-soft uppercase mb-4">
          Paso 1 · Selecciona los criterios y descarga la plantilla Excel
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mb-6">
          <SelectField label="Diseño Curricular" required options={disenoCurricularOptions} />
          <SelectField label="Período de Evaluación" required options={periodoOptions} />
          <SelectField label="Grado" required options={gradoOptions} />
          <SelectField label="Sección" required options={seccionOptions} />
        </div>
        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-lg bg-brand hover:bg-brand-dark text-white text-[0.875rem] font-semibold px-6 py-3 transition shadow-sm"
        >
          <Download className="w-[18px] h-[18px]" />
          Descargar plantilla Excel
        </button>

        {/* Step 2 */}
        <div className="mt-8 pt-7 border-t border-line">
          <p className="text-[0.72rem] font-semibold tracking-[0.07em] text-muted-soft uppercase mb-4">
            Paso 2 · Sube el Excel con las calificaciones completadas
          </p>

          <div className="flex items-start gap-3 rounded-lg border border-[#cfe0ea] bg-[#eef5f9] px-4 py-3 mb-5">
            <Info className="w-[18px] h-[18px] text-[#356e95] shrink-0 mt-0.5" />
            <p className="text-[0.85rem] text-[#3d5663] leading-relaxed">
              Completa la plantilla descargada{' '}
              <span className="font-semibold">sin modificar la estructura</span>. Solo
              edita las columnas de calificación.
            </p>
          </div>

          <button
            type="button"
            className="w-full rounded-xl border-2 border-dashed border-[#cdd8ce] bg-field px-6 py-12 flex flex-col items-center justify-center text-center cursor-pointer transition-colors hover:border-brand-accent hover:bg-brand-faint"
          >
            <span className="w-14 h-14 rounded-2xl bg-brand-soft text-brand grid place-items-center mb-4">
              <Table2 className="w-7 h-7" />
            </span>
            <p className="text-[0.95rem] font-semibold text-ink">
              Arrastra el Excel aquí o haz clic para seleccionar
            </p>
            <p className="text-[0.8rem] text-muted-soft mt-1.5">
              Solo archivos .xlsx descargados desde SIAGIE · Máx. 5 MB
            </p>
          </button>

          <div className="flex flex-wrap items-center gap-3 mt-6">
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg bg-brand hover:bg-brand-dark text-white text-[0.875rem] font-semibold px-6 py-3 transition shadow-sm"
            >
              <CheckCheck className="w-[18px] h-[18px]" />
              Procesar y guardar calificaciones
            </button>
            <button
              type="button"
              className="rounded-lg border border-line-strong text-slate text-[0.875rem] font-medium px-6 py-3 hover:border-danger hover:text-danger transition"
            >
              Cancelar
            </button>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default SubirCalificaciones
