import { Check } from 'lucide-react'
import Card from '../ui/Card'
import { matriculaSteps } from '../../data/matriculaData'

const doneCount = matriculaSteps.filter((s) => s.state === 'done').length
const progress = Math.round((doneCount / matriculaSteps.length) * 100)

/** Vertical step tracker shown alongside the individual enrollment form. */
function ProcesoStepper() {
  return (
    <aside className="w-[210px] shrink-0 sticky top-[104px] hidden lg:block">
      <Card className="p-4">
        <p className="text-[0.7rem] font-semibold tracking-[0.08em] text-muted-soft uppercase mb-3">
          Proceso de matrícula
        </p>
        <ol className="relative space-y-0.5">
          <span className="absolute left-[13px] top-3 bottom-3 w-px bg-line-strong" />
          {matriculaSteps.map((item) => {
            const isDone = item.state === 'done'
            const isCurrent = item.state === 'current'
            return (
              <li key={item.step} className="relative flex items-start gap-3 py-2">
                <span
                  className={
                    isDone
                      ? 'w-[26px] h-[26px] rounded-full bg-brand text-white grid place-items-center shrink-0 z-10'
                      : isCurrent
                        ? 'w-[26px] h-[26px] rounded-full bg-brand text-white grid place-items-center shrink-0 z-10 ring-4 ring-brand-soft text-[0.8rem] font-bold'
                        : 'w-[26px] h-[26px] rounded-full bg-canvas border border-line-strong text-muted-soft grid place-items-center shrink-0 z-10 text-[0.8rem] font-bold'
                  }
                >
                  {isDone ? <Check className="w-4 h-4" /> : item.step}
                </span>
                <div className="pt-0.5">
                  <p
                    className={`text-[0.65rem] leading-none mb-0.5 ${
                      isCurrent
                        ? 'text-brand font-semibold'
                        : isDone
                          ? 'text-muted-soft'
                          : 'text-[#bcc4c0]'
                    }`}
                  >
                    Paso {item.step}
                    {isCurrent && ' · Actual'}
                  </p>
                  <p
                    className={`text-[0.8125rem] leading-tight ${
                      isCurrent
                        ? 'font-semibold text-brand'
                        : isDone
                          ? 'font-medium text-ink'
                          : 'font-medium text-muted-soft'
                    }`}
                  >
                    {item.label}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
        <div className="mt-3 pt-3 border-t border-line">
          <div className="flex items-center justify-between text-[0.72rem] text-muted mb-1.5">
            <span>Progreso</span>
            <span className="font-semibold text-brand">
              {doneCount} de {matriculaSteps.length}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-line overflow-hidden">
            <div
              className="h-full bg-brand rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </Card>
    </aside>
  )
}

export default ProcesoStepper
